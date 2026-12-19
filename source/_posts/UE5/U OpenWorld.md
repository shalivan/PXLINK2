---
title: U Open World
description: RAW
categories:
  - PXL
tags:
  - Unreal
  - Rendering
  - Tech
  - Art
  - RealTime
  - GameDev
permalink: /u_openworld/
aliases:
  - u_openworld
---
> Obsidian: [[Level Design]] [[U PCG]] 



Fog > bloom > exposure > white balance > contr brig sat > tonemapping > gamma (gammma works only on LDR)


https://youtu.be/WrLFOoicBh4?t=128   << TECHNIKALIA OGLADN AC
https://youtu.be/XngmN2Evjho

World size  
Cell size  
Streaming range  
HLOD distances  
Player speed  
Vehicle speed


# World Partition


## World Settings

World partition  `World Partition Setup` >  `[x] Enable Straming` and utilize:
- **One Actor Per File** - (Unlike the old world comp system)
- **Data Layers** - allow dynamic loading.
- **Level Instancing** 
- **HLODs**  (you can change in actor detail> include in hlod) - Runtime Hash Class: `WorldPartitionRuntimeSpatialHash` Grid Type: `2D`
	- `is spatialy loaded` > actor always loaded (game mode/sky/global managers)

## World Partition Streaming Cells Grid
- Cells are loaded around the player **Cell size**  - można zmienić później determin **gird size** to stream
can prev grid in world details

Cell size 

| Cell Size (cm) | Usage             |
| -------------- | ----------------- |
| 6400           | dense city        |
| 12800          | common open world |
| 25600          | large worlds      |
| 51200          | very large worlds |
Load Range 

| Loading Range | Visible Area           |
| ------------- | ---------------------- |
| 2 cells       | small worlds           |
| 3 cells       | standard               |
| 4 cells       | vehicles / fast travel |
Load Source 
- Player 
## World Partition Runtime Hash Grid
Streaming uses **runtime spatial hash**. Usually 2D grid


Cell size 256 m  
Loading range 3  
Visible world ≈ 768 m radius
Grid type  2D

## World Partition Minimap 


# HLOD

## HLOD Grid
HLOD cells often match or exceed streaming cells.

|Layer|Distance|
|---|---|
|HLOD0|200–300 m|
|HLOD1|300–1000 m|
|HLOD2|1000 m+|



https://www.youtube.com/watch?v=oaon_1huRoI - from comandlet  (or increase page file)


# Landscape
## Landscape  Grid Size  

Landscape components should **not be smaller than streaming cells**.

| verts (res) | Quads / section | SUBSections | Component size        | Total Landscape Components |
| ----------- | --------------- | ----------- | --------------------- | -------------------------- |
| 32767       |                 |             | max res without tiles |                            |
| 8129 x 8129 | 127             | 4           | 254                   | 1024 (32x32)               |
| 4033 x 4033 | 63              | 4           | 126                   | 1024 (32x32)               |
| 2017 x 2017 | 63              | 4           | 126                   | 256 (16x16)                |
| 1009 x 1009 | 63              | 4           | 126                   | 64 (8x8)                   |
| 1009 x 1009 | 63              | 1           | 63                    | 256 (16x16)                |
| 505 x 505   | 63              | 4           | 126                   | 16 (4x4)                   |
| 505 x 505   | 63              | 1           | 63                    | 64 (8x8)                   |
| 253 x 253   | 63              | 4           | 126                   | 4 (2x2)                    |
| 253 x 253   | 63              | 1           | 63                    | 16 (4x4)                   |
| 127 x 127   | 63              | 4           | 126                   | 1                          |
| 127 x 127   | 63              | 1           | 63                    | 4 (2x2)                    |


Virtual texture
- in `Landscape` add slot 
- in `RuntimeVirtualTextur Volume` > 

#### Export 
Only loaded 
511 / 1021 < includ vert edges 
export on streaming proxies 

## Calculating Heightmap Z Scale

 Height range is a total of 512 units
 `Z scale =  Max H in cm / 512`
 -256 cm and 255.992, stored with 16-bit precision  then multiplied by the Z scale value (when you import the hmap)

```
512 units * 50 scale = 25600
512 units * 40 scale = 20480
20480 cm  * 0.001953125 = 40 scale 
204,8 m * 0.1953125 = 40 scale 
```



Landmass: 
https://youtu.be/GwJiN8LLnQI?t=1230











----




# Virtual texture & displacement 

1. create rtv x2. 
	- change one texture to height 
2. create RVT volume actor, 
	- bounds align actor, probe landscape  and setbounds 
3.  select landscape and add 3 draw in virtual tex slots. 


Displacement 
1. `\Config\DefaultEngine.ini`
	- r.Nanite.AllowTessellation=1
	- r.Nanite.Tessellation=1
2. Enable in material 
3.  in editor console 
	- r.Nanite.AllowTessellation 1
	- r.Nanite.Tessellation 1
5. Enable Nanite in landscape  & rebuild data 




# Water 

Create water 
- water manager 
- water body ocean >> tell water brush 
- water brush > passing h map info about changes to water mesh 
- water mesh > mesh surface itself 
- water bodies > r.Water_WaterMEsh.ShowTileBounds 1
-  make a hole in surface: https://youtu.be/d5Ft7UaYayM?t=1667

