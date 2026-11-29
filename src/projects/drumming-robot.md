---
title: Str1ker
description: A human size, open-source mech integrated with Robot Operating System.
image: ./images/drumming-robot.png
author: Valeriy Novytskyy
date: 2026-08-20
location: ^H Hackerspace
tags:
  [
    'engineering-robotics',
    'engineering-electrical',
    'engineering-mechanical',
    'engineering-software',
    'design-industrial',
    'tool-raspi',
    'tool-inventor',
  ]
---

import Gallery from '../components/Gallery';

## overview

Striker is a human-scale teleoperated mech built with metal casting, CNC machining, 3D printing, sheet metal parts, and tube frame chassis.

This open-source educational project features custom electronics and [Robot Operating System](https://www.ros.org/) integration, demonstrating how to design and build a large robot that combines mobility, sensing, and manipulation.

`youtube:https://www.youtube.com/embed/9n-nx7LwbT4?si=KnNq-Y1_ZgBZI_dP`

The robot moves on a mecanum base, articulates its head and arms, and visualizes live lidar and RGB-D perception in Robot Visualization tool (RViz). The arms terminate in solenoid end-effectors, suitable for a variety of manipulation tasks.

<Gallery>
  <img alt="body" src="./images/drumming-robot-body.png"/>
  <img alt="arms" src="./images/drumming-robot-arms.png"/>
  <img alt="wiring" src="./images/drumming-robot-wiring.jpg"/>
  <img alt="still" src="./images/drumming-robot-still-life.png"/>
  <img alt="actuators" src="./images/drumming-robot-lab.jpg"/>
  <img alt="power" src="./images/drumming-robot-power.jpg"/>
  <img alt="encoder" src="./images/drumming-robot-encoders.jpg"/>
  <img alt="motor" src="./images/drumming-robot-motor.jpg"/>
</Gallery>

## prototype

I started by prototyping a single arm out of wood to get it rotating, raising, extending, and triggering a drum stick using a solenoid on a spring:

`youtube:https://www.youtube.com/embed/Abf0k5A4z88`

Once the design for the robot arms was finalized, I printed and [re-cast](https://github.com/01binary/investment-casting) them out of Aluminum 356, then installed encoders and actuators. I also designed a head that could make facial expressions and voice [hypergrowls](https://www.youtube.com/watch?v=Stvc9zR3-KA).

<Gallery>
  <img alt="arm" src="./images/drumming-robot-arm.png"/>
  <img alt="sensor" src="./images/drumming-robot-arm-sensors.jpg"/>
  <img alt="machine" src="./images/drumming-robot-arm-tool.jpg"/>
  <img alt="assembly" src="./images/drumming-robot-arm-assembly.jpg"/>
  <img alt="code" src="./images/drumming-robot-encoder.jpg"/>
  <img alt="side" src="./images/drumming-robot-face-side.png"/>
  <img alt="front" src="./images/drumming-robot-face-front.png"/>
  <img alt="eyes" src="./images/drumming-robot-head-model.jpg"/>
</Gallery>

Some original concept art that went into the design of the metal parts:

<Gallery>
  <img alt="heads" src="./images/drumming-robot-concepts1.png"/>
  <img alt="body" src="./images/drumming-robot-concepts2.png"/>
  <img alt="legs" src="./images/drumming-robot-concepts3.png"/>
  <img alt="arms" src="./images/drumming-robot-concepts4.jpg"/>
</Gallery>

Next I'm integrating all four arms together, implementing inverse kinematics with [MoveIt](https://moveit.ros.org/), and locating drums using OpenCV with [Arducam](https://www.arducam.com/) NoIR stereo camera that can estimate positions of objects in the dark.

## downloads

The project files can be downloaded by cloning the [GitHub repository](https://github.com/01binary/drummingrobot).

| content                           | location                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------ |
| Mechanical parts                  | [parts](https://github.com/01binary/drummingrobot/tree/master/src/parts)       |
| Source code                       | [code](https://github.com/01binary/drummingrobot/tree/master/src/code)         |
| Concept art                       | [design](https://github.com/01binary/drummingrobot/tree/master/design)         |
| Documentation for components used | [doc](https://github.com/01binary/drummingrobot/tree/master/doc)               |
| Inspiration                       | [references](https://github.com/01binary/drummingrobot/tree/master/references) |
| 3D renders                        | [render](https://github.com/01binary/drummingrobot/tree/master/render)         |

![str1ker head](./images/drumming-robot-head.png)
