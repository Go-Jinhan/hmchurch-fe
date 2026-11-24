"""OZic AI 정밀 원형 무광 실버 뫼비우스 트위스트 링 생성

1. 완벽한 원형 루프 (R = 1.0)
2. 전 구간에 걸쳐 균일하고 우아하게 180도(pi) 부드럽게 트위스트되는 리본 밴드 (아래쪽 찌그러짐 원천 차단)
3. 모서리가 둥글고 부드러운 도톰한 단면 (폭: 0.38, 두께: 0.10)
4. 새틴 무광 실버 / 매트 메탈릭 (Satin Matte Silver Metallic)
"""
import bpy, bmesh, math, os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "models", "ozic-ring.glb")
OUT = os.path.normpath(OUT)

N_PATH, N_SEC = 240, 48
R = 1.0
WIDTH, THICK = 0.38, 0.10
POW = 3.5  # 부드럽게 라운딩된 사각-타원 단면

def sgnpow(v, e):
    return math.copysign(abs(v) ** e, v)

bpy.ops.wm.read_factory_settings(use_empty=True)

verts = []
for i in range(N_PATH):
    t = i / N_PATH
    th = 2.0 * math.pi * t
    # 전 구간에 걸쳐 균일하고 매끄럽게 반 바퀴(pi) 비틀림
    phi = math.pi * t

    # 완벽한 원 경로 (XY 평면 상에 중심 (0,0), 반경 R)
    cx, cy = math.cos(th), math.sin(th)
    px, py = R * cx, R * cy

    # 법선 벡터(반경 방향 단위벡터 rx, ry)와 z축 단위벡터
    rx, ry = cx, cy

    cp, sp = math.cos(phi), math.sin(phi)

    for j in range(N_SEC):
        u = 2.0 * math.pi * j / N_SEC
        # 둥근 모서리의 직사각형/타원 단면 좌표
        a = (WIDTH / 2.0) * sgnpow(math.cos(u), 2.0 / POW)
        n = (THICK / 2.0) * sgnpow(math.sin(u), 2.0 / POW)

        # 트위스트 회전: 반경 방향 벡터(r)와 Z축 벡터를 phi 각도로 회전
        dr = sp
        dz = cp
        mr = cp
        mz = -sp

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
        if i2 == 0:  # 이음매: phi가 pi이므로 단면이 180도 회전되어 half만큼 오프셋 연결
            b0 = (j + half) % N_SEC
            b1 = (j2 + half) % N_SEC
        else:
            b0 = j
            b1 = j2
        faces.append((i * N_SEC + j, i * N_SEC + j2, i2 * N_SEC + b1, i2 * N_SEC + b0))

mesh = bpy.data.meshes.new("OzicRing")
mesh.from_pydata(verts, [], faces)
mesh.update()

bm = bmesh.new()
bm.from_mesh(mesh)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(mesh)
bm.free()

for p in mesh.polygons:
    p.use_smooth = True

obj = bpy.data.objects.new("OzicRing", mesh)
bpy.context.scene.collection.objects.link(obj)

# 새틴 무광 실버 머티리얼 (Matte Silver / Satin Metallic)
mat = bpy.data.materials.new("OzicMatteSilver")
mat.use_nodes = True
b = mat.node_tree.nodes["Principled BSDF"]
b.inputs["Base Color"].default_value = (0.88, 0.90, 0.94, 1.0)  # 은은한 쿨 실버
b.inputs["Metallic"].default_value = 0.95
b.inputs["Roughness"].default_value = 0.28  # 고급스러운 무광 새틴 헤어라인/매트 메탈
mesh.materials.append(mat)

bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_apply=True, export_yup=False)
print("SUCCESSFULLY_EXPORTED:", OUT, len(verts), "verts", os.path.getsize(OUT), "bytes")
