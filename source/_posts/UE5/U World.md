---
title: U World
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
permalink: /u_world/
aliases:
  - uworld
---
> Obsidian: [[Level Design]] [[U PCG]] 





# Water 

Create water 
- water manager 
- water body ocean >> tell water brush 
- water brush > passing h map info about changes to water mesh 
- water mesh > mesh surface itself 
- water bodies > r.Water_WaterMEsh.ShowTileBounds 1
-  make a hole in surface: https://youtu.be/d5Ft7UaYayM?t=1667



# Fluid Flux 

### Create enviro
BP_FluxSimulationDomain 
BP_FluxModifierSourceActor
BP_FluxSurface_Water 

#### Create staic mesh 
- select surface 
- Procedural mesh editor [x]
2. component should apear: surfaceProceduralMesh  > GENERATE MESH  (pivot same as in sim)

