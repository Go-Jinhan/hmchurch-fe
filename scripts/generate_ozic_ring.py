"""OZic AI 트위스트 밴드 링 생성 -> public/models/ozic-ring.glb
실행: /Applications/Blender.app/Contents/MacOS/Blender --background --python scripts/generate_ozic_ring.py
링 축은 Z. 단면(둥근 사각 슈퍼엘립스)을 타원 경로를 따라 sweep 하며 폭 방향을 π 만큼 부드럽게 비튼다.
"""
import bpy, bmesh, math, os, sys

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "models", "ozic-ring.glb")
OUT = os.path.normpath(OUT)
N_PATH, N_SEC = 240, 48
RX, RY = 0.86, 0.94
WIDTH, THICK = 0.46, 0.07
POW = 7.0  # 단면 모서리 둥글기 (클수록 각짐)
T0, T1 = 0.5, 1.0  # 비틀림이 일어나는 구간

def sstep(x):
    x = max(0.0, min(1.0, x))
    return x * x * x * (x * (x * 6 - 15) + 10)

def sgnpow(v, e):
    return math.copysign(abs(v) ** e, v)

bpy.ops.wm.read_factory_settings(use_empty=True)
verts = []
for i in range(N_PATH):
    t = i / N_PATH
    th = 2 * math.pi * t
    phi = math.pi * sstep((t - T0) / (T1 - T0))
    cx, cy = math.cos(th), math.sin(th)
    px, py = RX * cx, RY * cy
    # 반경 방향(바깥 법선에 가까운 단위벡터)
    rl = math.hypot(RY * cx, RX * cy) or 1
    rx, ry = RY * cx / rl, RX * cy / rl
    cp, sp = math.cos(phi), math.sin(phi)
    for j in range(N_SEC):
        u = 2 * math.pi * j / N_SEC
        a = WIDTH / 2 * sgnpow(math.cos(u), 2 / POW)
        n = THICK / 2 * sgnpow(math.sin(u), 2 / POW)
        # d = cos(phi) z + sin(phi) r ; m = -sin(phi) z + cos(phi) r
        dz, dr = cp, sp
        mz, mr = -sp, cp
        x = px + a * dr * rx + n * mr * rx
        y = py + a * dr * ry + n * mr * ry
        z = a * dz + n * mz
        verts.append((x, y, z))

faces = []
half = N_SEC // 2
for i in range(N_PATH):
    i2 = (i + 1) % N_PATH
    for j in range(N_SEC):
        j2 = (j + 1) % N_SEC
        if i2 == 0:  # 이음매: phi=π 이므로 단면이 반 바퀴 어긋남
            b0, b1 = (j + half) % N_SEC, (j2 + half) % N_SEC
        else:
            b0, b1 = j, j2
        faces.append((i * N_SEC + j, i * N_SEC + j2, i2 * N_SEC + b1, i2 * N_SEC + b0))

mesh = bpy.data.meshes.new("OzicRing")
mesh.from_pydata(verts, [], faces)
mesh.update()
bm = bmesh.new(); bm.from_mesh(mesh)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(mesh); bm.free()
for p in mesh.polygons: p.use_smooth = True
obj = bpy.data.objects.new("OzicRing", mesh)
bpy.context.scene.collection.objects.link(obj)

mat = bpy.data.materials.new("OzicGold")
mat.use_nodes = True
b = mat.node_tree.nodes["Principled BSDF"]
b.inputs["Base Color"].default_value = (1.0, 0.77, 0.34, 1)
b.inputs["Metallic"].default_value = 1.0
b.inputs["Roughness"].default_value = 0.1
mesh.materials.append(mat)

bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_apply=True, export_yup=False)
print("EXPORTED", OUT, len(verts), "verts", os.path.getsize(OUT), "bytes")
