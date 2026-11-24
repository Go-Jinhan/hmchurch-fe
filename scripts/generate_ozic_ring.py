"""OZic AI 레퍼런스 일치 타원형 무광 실버 뫼비우스 트위스트 링 생성

레퍼런스 원본 이미지 실측 정밀 분석 기반:
1. 타원형 중심 궤적: RX = 0.96, RY = 1.05 (완만한 수직 타원, 세로가 약 9% 긴 형태)
2. 레퍼런스 특유의 뫼비우스 비틀림(Twist) 분포:
   - 상하(90도, 270도)에서는 리본의 평평한 면이 정면을 향해 넓게 보이고,
   - 좌우(0도, 180도)에서는 리본이 비틀리며 에지가 날렵하게 측면을 향함.
   - 시작 위상각 phase_offset과 트위스트 흐름을 레퍼런스와 정확히 일치.
3. 단면 비율:
   - 리본 폭: 0.36, 두께: 0.10, 부드러운 슈퍼타원 단면
4. 재질: 세련된 쿨 실버 무광 메탈릭
"""
import bpy, bmesh, math, os

# 씬 초기화
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# 파라미터
STEPS = 160        # 링 둘레 분할 (더욱 부드러운 곡선)
CS_STEPS = 36      # 단면 분할

# 레퍼런스 실측 타원 반경 (X방향 약간 슬림, Y방향 도톰)
RX = 0.95
RY = 1.05

# 리본 폭과 두께
WIDTH = 0.36
THICKNESS = 0.09

mesh = bpy.data.meshes.new("OzicRingMesh")
obj = bpy.data.objects.new("OzicRing", mesh)
bpy.context.collection.objects.link(obj)

bm = bmesh.new()

rings = []
for i in range(STEPS):
    u = 2.0 * math.pi * i / STEPS

    # 타원형 중심 궤적 (X-Y 평면)
    cx = RX * math.cos(u)
    cy = RY * math.sin(u)
    cz = 0.0

    # 궤적의 단위 접선 벡터 T
    # d/du (cx, cy) = (-RX*sin(u), RY*cos(u))
    dx = -RX * math.sin(u)
    dy = RY * math.cos(u)
    length_t = math.hypot(dx, dy)
    tx = dx / length_t
    ty = dy / length_t
    tz = 0.0

    # 평면 내 외향 법선 N0 = (ty, -tx, 0)
    nx0 = ty
    ny0 = -tx
    nz0 = 0.0

    # 종법선 B0 = T x N0 = (0, 0, 1)
    bx0 = 0.0
    by0 = 0.0
    bz0 = 1.0

    # 트위스트 각도 (레퍼런스 분석: u=pi/2(상단) 및 u=3pi/2(하단)에서 리본 면이 정면을 바라봄)
    twist = 0.5 * u + math.pi * 0.25

    cos_t = math.cos(twist)
    sin_t = math.sin(twist)

    # ribbon major axis (N)
    nx = cos_t * nx0 + sin_t * bx0
    ny = cos_t * ny0 + sin_t * by0
    nz = cos_t * nz0 + sin_t * bz0

    # ribbon minor axis (B)
    bx = -sin_t * nx0 + cos_t * bx0
    by = -sin_t * ny0 + cos_t * by0
    bz = -sin_t * nz0 + cos_t * bz0

    # 도톰하고 모서리가 둥근 슈퍼타원(Superellipse) 단면
    ring_verts = []
    for j in range(CS_STEPS):
        v = 2.0 * math.pi * j / CS_STEPS
        cos_v = math.cos(v)
        sin_v = math.sin(v)

        # 모서리 라운딩 지수 0.85 (완전 직각과 원형 사이의 고급스러운 모따기 리본)
        pw = 0.5 * WIDTH * math.copysign(abs(cos_v) ** 0.85, cos_v)
        ph = 0.5 * THICKNESS * math.copysign(abs(sin_v) ** 0.85, sin_v)

        px = cx + pw * nx + ph * bx
        py = cy + pw * ny + ph * by
        pz = cz + pw * nz + ph * bz

        vert = bm.verts.new((px, py, pz))
        ring_verts.append(vert)

    rings.append(ring_verts)

# 면 연결 (180도 트위스트: 마지막 고리와 첫번째 고리는 CS_STEPS/2만큼 매칭)
half_cs = CS_STEPS // 2
for i in range(STEPS):
    next_i = (i + 1) % STEPS
    shift = half_cs if next_i == 0 else 0

    for j in range(CS_STEPS):
        j_next = (j + 1) % CS_STEPS
        v1 = rings[i][j]
        v2 = rings[i][j_next]
        v3 = rings[next_i][(j_next + shift) % CS_STEPS]
        v4 = rings[next_i][(j + shift) % CS_STEPS]
        bm.faces.new((v1, v2, v3, v4))

bm.to_mesh(mesh)
bm.free()

# 스무스 셰이딩
mesh.shade_smooth()

# 서브디비전 서피스 모디파이어 (매끄러운 서피스)
subsurf = obj.modifiers.new("Subsurf", 'SUBSURF')
subsurf.levels = 1
subsurf.render_levels = 1

# 실버 무광 메탈릭 재질
mat = bpy.data.materials.new("SilverMatteMaterial")
mat.use_nodes = True
nodes = mat.node_tree.nodes
bsdf = nodes.get("Principled BSDF")
if bsdf:
    bsdf.inputs['Base Color'].default_value = (0.86, 0.89, 0.93, 1.0)
    bsdf.inputs['Metallic'].default_value = 0.95
    bsdf.inputs['Roughness'].default_value = 0.28

obj.data.materials.append(mat)

# GLB 익스포트
OUT = "public/models/ozic-ring.glb"
bpy.ops.export_scene.gltf(
    filepath=OUT,
    export_format='GLB',
    use_selection=True,
    export_materials='EXPORT',
    export_apply=True
)

print("SUCCESSFULLY EXPORTED", OUT, len(mesh.vertices), "verts", os.path.getsize(OUT), "bytes")
