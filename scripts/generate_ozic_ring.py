"""OZic AI 브러쉬드 티타늄 뫼비우스 트위스트 링 생성 (둘레 방향 U, 단면 방향 V UV 포함)"""
import bpy, bmesh, math, os

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

STEPS = 240
CS_STEPS = 48  # 짝수여야 이음매 오프셋(CS_STEPS//2)이 정수
RX = 1.14
RY = 0.92
WIDTH = 0.45
THICKNESS = 0.070

mesh = bpy.data.meshes.new("OzicRingMesh")
obj = bpy.data.objects.new("OzicRing", mesh)
scene.collection.objects.link(obj)

bm = bmesh.new()
uv_layer = bm.loops.layers.uv.new("UVMap")
rings = []
for i in range(STEPS):
    u = 2.0 * math.pi * i / STEPS
    cx = RX * math.cos(u)
    cy = RY * math.sin(u)
    cz = 0.0

    dx = -RX * math.sin(u)
    dy = RY * math.cos(u)
    t_len = math.hypot(dx, dy)
    tx, ty, tz = dx / t_len, dy / t_len, 0.0

    twist = 0.5 * u + 0.25 * math.pi
    bx = -ty * math.sin(twist)
    by = tx * math.sin(twist)
    bz = math.cos(twist)
    b_len = math.sqrt(bx*bx + by*by + bz*bz)
    bx /= b_len; by /= b_len; bz /= b_len

    nx = ty * bz - tz * by
    ny = tz * bx - tx * bz
    nz = tx * by - ty * bx

    hw = WIDTH / 2.0
    ht = THICKNESS / 2.0
    ring_verts = []
    for j in range(CS_STEPS):
        theta = 2.0 * math.pi * j / CS_STEPS
        c, s = math.cos(theta), math.sin(theta)
        c_p = math.copysign(abs(c) ** 0.65, c)
        s_p = math.copysign(abs(s) ** 0.65, s)
        px = cx + (hw * c_p) * bx + (ht * s_p) * nx
        py = cy + (hw * c_p) * by + (ht * s_p) * ny
        pz = cz + (hw * c_p) * bz + (ht * s_p) * nz
        ring_verts.append(bm.verts.new((px, py, pz)))
    rings.append(ring_verts)

for i in range(STEPS):
    r1 = rings[i]
    r2 = rings[(i + 1) % STEPS]
    # 반 바퀴 비틀림이므로 마지막 링은 첫 링과 단면이 180° 어긋나 있다 -> 오프셋으로 이음매를 맞춘다
    off = CS_STEPS // 2 if i == STEPS - 1 else 0
    for j in range(CS_STEPS):
        v1 = r1[j]
        v2 = r1[(j + 1) % CS_STEPS]
        v3 = r2[(j + 1 + off) % CS_STEPS]
        v4 = r2[(j + off) % CS_STEPS]
        face = bm.faces.new((v1, v2, v3, v4))
        # U: 둘레 방향, V: 단면 방향 (이음매 면은 U=1.0으로 감아 래핑 오류 방지)
        u0 = i / STEPS
        u1 = (i + 1) / STEPS
        v0 = j / CS_STEPS
        v1_ = (j + 1) / CS_STEPS
        for loop, (lu, lv) in zip(face.loops, ((u0, v0), (u0, v1_), (u1, v1_), (u1, v0))):
            loop[uv_layer].uv = (lu, lv)

for f in bm.faces:
    f.smooth = True

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(mesh)
bm.free()
mesh.update()

mat = bpy.data.materials.new("OzicMat")
mat.use_nodes = True
bsdf = mat.node_tree.nodes.get("Principled BSDF")
if bsdf:
    bsdf.inputs["Base Color"].default_value = (0.04, 0.045, 0.05, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.98
    bsdf.inputs["Roughness"].default_value = 0.32
mesh.materials.append(mat)

OUT = os.path.abspath("public/models/ozic-ring.glb")
os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_apply=True, export_yup=False)
print(f"SUCCESSFULLY EXPORTED {OUT} size: {os.path.getsize(OUT)} bytes")
