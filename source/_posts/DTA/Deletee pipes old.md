




model

zdjecia 
scan rc
scan model mask rc
scan model mask clean h
scan hi rc 
zbrushed ? mid 
H lo 
H caches 
lo bake pivot 
lo unreal pivot 
marmo / cop 
bake ??? 

geo > container 

OUT ???

details(0,'name')`




| |Default|Adam def|VA3| |SK|PP2|
|---|---|---|---|---|---|---|
|Skeletal Mesh                     | - |-| | |On| -
|Generate Missing Collision        | v |?||||-
|Staticm MeshLODGroup              |   |-||||-
|Vert Color                        | Ignore |Repleace |Repleace|||Repleace||
|Remove Degenerates                | v |v| | x|| -
|Building Reversed Index Buffer    | v |v| | x|| -
|Generate Lightmap UVs             | v |-||||-
|One Convex Hull per UCX           | v |?|| x||-
|Combine Meshes                    | - | || x||-
|Transform Vertex to Absolut       | v |???|On| x|| ?
|Import Mesh LOD's                 |   | | depending on Houdini | - ||-
|Normal Import                     | Import N | |Import N & Tang| Import N || Import N
|Normal Generation                 | Mikk | || ||-
|Compute Weighted Normal           | v | || x || -
|.|
|Transform                         | ident | ident | |||-
|.|
|Convert Scene                     | v | |On| x || On
|Force Front XAxis                 | - | || || x
|Convert Scene to Unit             | - | ||||-
|Override Full Name                | v | |On| x||-
|.|
|Material                          |   |-||||-
|Reorder mat to fbx                | v | | On|||-



OLD

```
|Exports, Cache||
|---|---|
| Maps Bake |```$HIP/`opname("..")`/export/bake/${OS}/${OS}_$(CHANNEL).tga``` |   
|**Game**|
|TextureSheet / MorionVector seqence | ```$HIP/`opname("..")`/export/bake/${OS}_sequence/``` |      
|TextureSheet / MorionVector | ```$HIP/`opname("..")`/export/bake/``` |  
|Heightfields | ```$HIP/`opname("..")`/export/heightfields/$OS/``` |
|Vertex Anims ROP |```$HIP/`opname("../..")`/export/vat_$OS``` |       
|Niagara | ``` $HIP/`opname("..")`/export/niagara/$OS.hbjson ``` |
|Impostors| ```$HIP/`opname("..")`/export/${OS}_impostor/sequence/${OS}.$F4.exr``` |
|Impostors| ```$HIP/`opname("..")`/export/${OS}_impostor/${OS}_beauty.exr``` |
|**COP**|
|COP image | ```$HIP/`opname("..")`_cop/${OS}.exr```
|Embeded assets| opdef:/Sop/...
```



```
- `$JOB/` - setup on /Content/ folder to access global HDA folder
- `$HIP/`
	- `$HIPNAME.hip` - Main file
	- `/out/` - Exports
		- ``` /`opname("..")`/ ```  
			- ```/`details(0,'name')`/```   
				- `$OS_lod0.fbx` - Export final  LOD  0
				- `$OS_hi_proxy .fbx` -  Proxy for sculpt 
				- `$OS.ztl` - Tool (ctrl shift T)  
				- `$OS_hi .fbx` - Hi for bake
				- `$OS_lo.fbx` -  Lo for bake
			    - `$OS_lo_cage.fbx` - cage for bake      
			    - `fileA.png` - Export    / in same folder as  spp/sbs   
			- ``` /marmoset/ ```  (easy to have export path with source file)
				- marmo..tbscene
				- marmo_nm.png
	- `/hou/`  or  
		- ``` `opname("..")`/ ``` 
			- `/high/` - Z-brush meshes
			- /proxy/ - Saved obj for other software
			- `/cache/` - Caches. (step in asset process that can be recreated) 
			- `/temp/`- Temp cache 
			- `/bake/` - Bake if from Houdini
			- `/mat/` - Material / Marmoset
	- `/hda/` - HDA - (Better to keep hda's in JOB/HDA/... folder)
	- `/src/` - Sources 
		- Gaea
		- Scans
	- `/img/` - Renders and 
	- `/old/`
	- `ref.pur` - References
```
