"""Run in the repository root with Blender 4.3. Arguments after -- select the projects."""
import bpy as b, math as m, os, sys
from mathutils import Vector
pi=m.pi
def material(name,rgb,metal=0,rough=.32,path=None):
    a=b.data.materials.new(name)
    a.use_nodes=True
    t=a.node_tree
    p=t.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value=(*rgb,1)
    p.inputs["Metallic"].default_value=metal
    p.inputs["Roughness"].default_value=rough
    if path:
        tex=t.nodes.new('ShaderNodeTexImage')
        tex.image=b.data.images.load(os.path.abspath(path))
        t.links.new(tex.outputs[0],p.inputs["Emission Color"])
        p.inputs["Emission Strength"].default_value=.92
        p.inputs['Specular IOR Level'].default_value=.16
    return a

def block(parent,w,h,d,r,loc,mat,bevel=0,rot=0):
    outline=[]
    for k,(x,y) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
        for j in range(17):
            t=pi/2*(k+j/16)
            outline.append(((w/2-r)*x+r*m.cos(t),(h/2-r)*y+r*m.sin(t)))
    n=len(outline)
    verts=[(x,y,z) for z in (-d/2,d/2) for x,y in outline]
    faces=[tuple(reversed(range(n))),tuple(range(n,n*2))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    mesh=b.data.meshes.new(mat.name)
    mesh.from_pydata(verts,[],faces)
    uv=mesh.uv_layers.new()
    for i,l in enumerate(mesh.loops):
        x,y,z=verts[l.vertex_index]
        uv.data[i].uv=(x/w+.5,y/h+.5)
    ob=b.data.objects.new(mat.name,mesh)
    b.context.collection.objects.link(ob)
    ob.parent=parent
    ob.location=loc
    ob.rotation_euler.z=rot
    ob.data.materials.append(mat)
    if bevel:
        mod=ob.modifiers.new('Milled edges','BEVEL')
        mod.width=bevel
        mod.segments=5
        mod.harden_normals=True
        ob.modifiers.new('Surface','WEIGHTED_NORMAL')
    return ob

def device(i,j,pos,rot,scale):
    phone=i in [0,2,6]
    w,h,r,d=(2.05,4.32,.26,.24) if phone else (6.36,4.14,.18,.23)
    parent=b.data.objects.new('Device',None)
    b.context.collection.objects.link(parent)
    parent.location=pos
    parent.rotation_euler=[m.radians(t) for t in rot]
    parent.scale=(scale,)*3
    mat=material('Display',(0,0,0),0,.16,'public/screens/%d-%d.png'%(i,j))
    bdr=.16 if phone else .3
    block(parent,w+bdr,h+bdr,d,r+.09,(0,0,0),steel,.04)
    block(parent,w+bdr-.035,h+bdr-.035,.055,r+.074,(0,0,d/2),black,.022)
    block(parent,w,h,.006,r,(0,0,d/2+.03),mat)
    if phone:
        block(parent,.58,.15,.01,.074,(0,h/2-.115,d/2+.038),black)
        block(parent,.09,.09,.01,.044,(.2,h/2-.115,d/2+.047),lens)
        block(parent,.67,.023,.009,.01,(0,-h/2+.085,d/2+.038),steel)
        for y in (.93,.42,-.1):
            block(parent,.045,.36,.09,.02,(-w/2-bdr/2,y,0),steel,.012)
        block(parent,.047,.63,.09,.02,(w/2+bdr/2,.41,0),steel,.012)
    else:
        block(parent,.07,.07,.01,.034,(0,h/2+.076,d/2+.04),lens)
        block(parent,.5,.05,.064,.022,(w/2-.4,h/2+bdr/2,0),steel,.01)

def area(pos,power,size,color,sy):
    b.ops.object.light_add(type='AREA',location=pos)
    o=b.context.object
    o.data.energy=power
    o.data.color=color
    o.data.shape='RECTANGLE'
    o.data.size=size
    o.data.size_y=sy
    o.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()

S=b.context.scene
S.render.engine='CYCLES'
S.cycles.samples=int(os.getenv('SAMPLES',10))
S.cycles.use_denoising=False
S.cycles.max_bounces=1
S.cycles.sample_clamp_indirect=1.0
S.render.resolution_x=int(os.getenv('WIDTH',1680))
S.render.resolution_y=int(S.render.resolution_x*9/16)
S.render.resolution_percentage=100
S.render.image_settings.file_format='WEBP'
S.render.image_settings.quality=93
S.view_settings.view_transform='AgX'
S.view_settings.look='AgX - Medium High Contrast'
S.world.use_nodes=True
S.world.node_tree.nodes['Background'].inputs[0].default_value=(.18,.19,.22,1)
S.world.node_tree.nodes['Background'].inputs[1].default_value=.35
pal=[(.64,.061,.014),(.18,.17,.15),(.014,.095,.56),(.53,.34,.20),(.48,.036,.012),(.22,.12,.6),(.13,.22,.04),(.015,.35,.39),(.89,.38,.06)]
steel=material('Titanium',(.48,.52,.55),.94,.21)
black=material('Ceramic',(.004,.005,.007),.38,.13)
lens=material('Lens',(.018,.05,.12),.6,.08)
for i in map(int,sys.argv[sys.argv.index('--')+1:]):
    b.ops.object.select_all(action='SELECT')
    b.ops.object.delete(use_global=False)
    c=pal[i]
    clay=material('Stone',c,.06,.48)
    charcoal=material('Obsidian',tuple(t*.09 for t in c),.33,.29)
    block(None,50,50,.5,.1,(0,0,-3.4),clay)
    angle=m.radians([27,-27,-32,38,-36,20,33,-25,24][i])
    if i in (0,4,5):
        for j in range(-17,18):
            x=j*.54
            block(None,.46,28,.82,.05,(x*m.cos(angle),x*m.sin(angle),-2.67+.32*m.cos(j*.65)),charcoal if i==4 else clay,.055,angle)
    elif i in (2,7,8):
        for j in range(4):
            r=11-2.3*j
            block(None,r,r,.265,r/2-.01,(-2.8,2.4,-3+j*.26),clay,.06)
    else:
        for j in range(7):
            y=(j-3)*2.1
            block(None,32,2.06,.36,.02,(-y*m.sin(angle),y*m.cos(angle),-2.7+j*.128),clay,.015,angle)
    if i in (0,2,6):
        side=1 if i!=2 else -1
        device(i,0,(-1.18*side,-.16,.52),(15,-27*side,(-14 if i==6 else -9)*side),1.07)
        device(i,1,(1.26*side,.23,-.4),(9,-28*side,-12*side),1.02)
    else:
        side=1 if i in [1,4,7] else -1
        device(i,0,(0,0,0),(17,side*-29,side*-8),1.04)
    area((-5,4,7),950,5,(1,.9,.8),3)
    area((5,2,2),510,1,(.73,.86,1),6)
    area((1,-5,3),230,5,(1,.87,.77),.55)
    area((-4,1,-.9),155,3,(1,.8,.57),.36)
    b.ops.object.camera_add(location=(0,0,16.6))
    S.camera=b.context.object
    S.camera.data.lens=51
    S.render.filepath=os.path.abspath('public/renders/'+str(i)+'.webp')
    b.ops.render.render(write_still=True)
