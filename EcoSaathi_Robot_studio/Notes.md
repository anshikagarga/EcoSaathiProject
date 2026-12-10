# EcoSaathi — Track C
## Complete 3D Robot Development Notes
### Beginner to Advanced | Blender to React Website Integration

**Project:** EcoSaathi — Segregate Better. Waste Less. Build a Cleaner India.

**Track:** C — 3D Robot Companions, Animations and Future AI Assistant

**Primary software:** Blender 5.3.0

**Frontend technologies:** React.js, JavaScript, Three.js, React Three Fiber, Framer Motion

**Automation:** Python and Blender Python API

---

# C1 — RESEARCH & CHARACTER CONCEPT

Status: COMPLETED

## Objective
Finalize both robot identities before beginning 3D modelling.

## 1.1 Character identity

ECO:
- Nature and waste segregation guide.
- Energetic, curious and encouraging.
- Lavender identity.
- Leaf-inspired chest emblem.

SAATHI:
- Community and rewards guide.
- Calm, thoughtful and supportive.
- Sage-green identity.
- Interconnected-circle chest emblem.

## 1.2 Shared dimensions

- Height: 90 cm.
- Head: Large rounded oval.
- Neck: Short mechanical joint.
- Torso: Rounded capsule.
- Arms: Articulated.
- Hands: Four digits (three fingers and one thumb).
- Legs: Compact articulated structure.
- Feet: Wide rounded structure.

## 1.3 Face design

- Large expressive digital eyes.
- Animated digital mouth.
- Glossy eye screens.
- Blinking eyelids.
- Expressive eye movements.

## 1.4 Materials and colours

ECO:
- Pearl white: #F4F1ED
- Lavender: #B9A5E8
- Soft violet: #8874C5
- Eye glow: #A8BFFF

SAATHI:
- Pearl white: #F4F1ED
- Sage green: #A8BEA2
- Deep sage: #718E76
- Eye glow: #B9DCC1

## Deliverable
Approved character design blueprint for ECO and SAATHI.

---

# C2 — BLENDER ENVIRONMENT SETUP

Status: IN PROGRESS

## Objective
Understand Blender from the basics and prepare the development environment.

## 2.1 Project organization

Create this folder structure:

EcoSaathi_Robot_Studio/
- 01_Character_Design/
- 02_Blender_Projects/
- 03_ECO_Model/
- 04_SAATHI_Model/
- 05_Shared_Assets/
- 06_Textures/
- 07_Animations/
- 08_Exports_GLB/
- 09_References/
- 10_Backups/

## 2.2 Blender installation and configuration

Learn:
- Blender installation.
- Blender version verification.
- Interface preferences.
- Saving and opening projects.
- Workspace management.
- File organization.

## 2.3 Blender interface

Understand:
- 3D Viewport.
- Outliner.
- Properties Editor.
- Timeline.
- Toolbar.
- Menu bar.
- Status bar.

## 2.4 Viewport navigation

Learn:
- Orbit.
- Pan.
- Zoom.
- Front view.
- Side view.
- Top view.
- Perspective view.
- Orthographic view.

Keyboard shortcuts:
- Middle Mouse: Orbit.
- Shift + Middle Mouse: Pan.
- Mouse Wheel: Zoom.
- Numpad 1: Front.
- Numpad 3: Side.
- Numpad 7: Top.
- Numpad 5: Perspective/Orthographic toggle.

## 2.5 Object Mode and Edit Mode

Learn:
- Object selection.
- Object Mode.
- Edit Mode.
- Vertex selection.
- Edge selection.
- Face selection.
- Duplicate objects.
- Delete objects.
- Apply transformations.

## 2.6 Basic transformations

- G: Move.
- R: Rotate.
- S: Scale.
- X/Y/Z: Axis selection.
- Shift + D: Duplicate.
- Ctrl + Z: Undo.
- Tab: Switch modes.

## 2.7 Basic 3D shapes

Practice:
- Cube.
- UV Sphere.
- Cylinder.
- UV Sphere modifications.
- Torus.
- Cone.
- Bevel.
- Extrude.
- Inset.
- Loop cuts.

## 2.8 Modelling fundamentals

Understand:
- Mesh geometry.
- Vertices.
- Edges.
- Faces.
- Normals.
- Origin points.
- Object dimensions.
- Object transforms.

## 2.9 Blender Python

Learn:
- Python Console.
- Scripting workspace.
- Running scripts.
- Creating objects using bpy.
- Moving and scaling objects using Python.
- Creating materials using Python.
- Organizing objects into collections.
- Saving Blender files through scripts.

## 2.10 First prototype

Build a simple block-based humanoid robot using:
- Sphere for head.
- Rounded cube for torso.
- Cylinders for arms and legs.
- Basic shapes for feet.

This is a practice prototype, not the final ECO model.

## Deliverables
- Organized project folders.
- Working Blender environment.
- Basic modelling knowledge.
- First Python-generated 3D scene.
- Simple robot prototype.

---

# C3 — ECO 3D MODELLING

Status: NOT STARTED

## Objective
Create the complete ECO character from scratch.

## 3.1 Head modelling

Learn:
- UV Sphere creation.
- Scaling and proportion.
- Smooth shading.
- Shape refinement.
- Bevel and subdivision.
- Rounded head structure.

Create:
- Main head shell.
- Face panel.
- Eye sockets.
- Eye surfaces.
- Mouth display area.
- Side details.
- Ear-like mechanical elements if required.

## 3.2 Eye modelling

Create:
- Left eye.
- Right eye.
- Dark glossy eye screens.
- Iris elements.
- Pupil elements.
- Glow elements.

Prepare eyes for blinking and expression changes.

## 3.3 Digital mouth

Create:
- Mouth display surface.
- Smile expression.
- Neutral expression.
- Talking expression.

Keep the mouth separate from the head mesh for easier animation.

## 3.4 Neck

Create:
- Neck connector.
- Mechanical joint.
- Head attachment.
- Rotation-friendly structure.

## 3.5 Torso

Create:
- Rounded main body.
- Chest panel.
- Front emblem.
- Upper body shell.
- Back shell.
- Mechanical connection points.

## 3.6 ECO chest emblem

Create a small leaf-inspired emblem.

Keep it as a separate object or material detail.

## 3.7 Arms

Create:
- Left shoulder.
- Right shoulder.
- Upper arm.
- Elbow joints.
- Forearms.
- Wrist joints.

Make the structure suitable for rigging.

## 3.8 Hands

Create:
- Three fingers per hand.
- One thumb per hand.
- Finger joints.
- Palm structure.
- Wrist attachment.

## 3.9 Legs

Create:
- Left hip joint.
- Right hip joint.
- Upper legs.
- Knee joints.
- Lower legs.
- Ankle joints.

## 3.10 Feet

Create:
- Rounded feet.
- Sole details.
- Mechanical ankle connectors.

## 3.11 Character assembly

Join and organize all parts logically.

Check:
- Correct proportions.
- Symmetry.
- Joint alignment.
- Head/body connections.
- Hand and foot placement.
- Object naming.
- Object origins.

## Deliverables
- ECO complete 3D model.
- Separate facial components.
- Organized model hierarchy.
- ECO.blend source file.

---

# C4 — SAATHI 3D MODELLING

Status: NOT STARTED

## Objective
Create SAATHI while maintaining the shared design language.

## 4.1 Reusable architecture

Reuse suitable:
- Head structure.
- Torso proportions.
- Arm structure.
- Hand design.
- Leg structure.
- Foot design.
- Common mechanical joints.

## 4.2 SAATHI customization

Customize:
- Sage-green accents.
- Eye colours.
- Chest emblem.
- Facial expression details.
- Personality-related design elements.

## 4.3 SAATHI assembly

Check:
- Proportions match ECO.
- Joint positions match the shared architecture.
- Materials are consistent.
- Face remains recognizable.
- Character identity is distinct.

## Deliverables
- Complete SAATHI model.
- SAATHI.blend source file.
- Reusable shared components.

---

# C5 — MATERIALS, LIGHTING & DETAILS

Status: NOT STARTED

## Objective
Give both robots a premium and realistic appearance.

## 5.1 Material fundamentals

Learn:
- Principled BSDF.
- Base Color.
- Metallic.
- Roughness.
- IOR.
- Alpha.
- Emission.
- Material Preview.

## 5.2 Robot materials

Create:
- Pearl ceramic material.
- Lavender satin material.
- Sage satin material.
- Metallic joint material.
- Glossy black glass.
- Eye emission material.
- Matte polymer material.

## 5.3 Surface details

Add:
- Small panel gaps.
- Mechanical connectors.
- Seam lines.
- Decorative lights.
- Chest emblem details.
- Subtle surface detailing.

## 5.4 Lighting

Learn:
- Area lights.
- Point lights.
- Sun lights.
- HDRI environments.
- Three-point lighting.
- Shadows.
- Ambient lighting.

## 5.5 Rendering

Learn:
- Camera placement.
- Render settings.
- Eevee.
- Cycles.
- Resolution.
- Sampling.
- Denoising.

Create:
- ECO front render.
- ECO three-quarter render.
- SAATHI front render.
- SAATHI three-quarter render.
- Combined companion render.

## Deliverables
- Final materials.
- Lighting setup.
- Character presentation renders.

---

# C6 — RIGGING

Status: NOT STARTED

## Objective
Make the robots capable of movement.

## 6.1 Rigging fundamentals

Understand:
- Armatures.
- Bones.
- Bone hierarchy.
- Parenting.
- Weight painting.
- Inverse kinematics.
- Forward kinematics.
- Constraints.

## 6.2 Shared rig architecture

Create bones for:
- Root.
- Body.
- Chest.
- Neck.
- Head.
- Left shoulder.
- Right shoulder.
- Elbows.
- Wrists.
- Fingers.
- Hips.
- Knees.
- Ankles.

## 6.3 Facial controls

Create separate controls for:
- Eye movement.
- Blinking.
- Mouth expressions.
- Head tilt.

## 6.4 Rig testing

Test:
- Head rotation.
- Arm rotation.
- Hand movement.
- Leg movement.
- Foot movement.
- Body movement.

Avoid mesh deformation and incorrect joint movement.

## Deliverables
- ECO rig.
- SAATHI rig.
- Working facial controls.
- Test poses.

---

# C7 — ANIMATION

Status: NOT STARTED

## Objective
Create six reusable animation states for both companions.

## 7.1 Animation fundamentals

Learn:
- Timeline.
- Keyframes.
- Dope Sheet.
- Graph Editor.
- Animation curves.
- Interpolation.
- Animation actions.
- Action organization.

## 7.2 Idle animation

Create:
- Gentle breathing.
- Natural blinking.
- Slight head movement.
- Subtle body movement.

## 7.3 Greeting animation

Create:
- Friendly hand wave.
- Head movement.
- Happy eyes.
- Welcoming expression.

## 7.4 Listening animation

Create:
- Focused eyes.
- Small head tilt.
- Gentle movement.
- Attentive expression.

## 7.5 Thinking animation

Create:
- Curious eyes.
- Slight head tilt.
- Subtle glowing effect.
- Thoughtful body movement.

## 7.6 Talking animation

Create:
- Mouth movement.
- Facial expression changes.
- Small hand gestures.
- Natural head movement.

## 7.7 Celebration animation

Create:
- Excited movement.
- Happy expressions.
- Hand gestures.
- Body bounce.
- Optional particle sparkles.

## 7.8 Personality differences

ECO:
- Energetic.
- Faster gestures.
- Curious expressions.
- Enthusiastic greeting.

SAATHI:
- Smooth.
- Gentle.
- Calm expressions.
- Supportive gestures.

## Deliverables
- Six animation actions for ECO.
- Six animation actions for SAATHI.
- Animation testing files.

---

# C8 — GLB/GLTF EXPORT

Status: NOT STARTED

## Objective
Prepare optimized 3D assets for website integration.

## 8.1 Export fundamentals

Understand:
- GLB.
- GLTF.
- Mesh export.
- Materials.
- Textures.
- Animation export.
- Object hierarchy.
- Coordinate systems.

## 8.2 Export preparation

Before export:
- Apply appropriate transforms.
- Check object hierarchy.
- Check normals.
- Remove unnecessary objects.
- Check material compatibility.
- Check animation actions.
- Check model scale.

## 8.3 Optimization

Learn:
- Polygon reduction.
- Decimation.
- Texture resizing.
- Texture compression.
- Mesh optimization.
- Draco geometry compression.
- KTX2/Basis texture compression.

## 8.4 Export assets

Create:
- ECO.glb.
- SAATHI.glb.

Keep editable source files separately.

## 8.5 Testing

Test:
- Model appearance.
- Materials.
- Textures.
- Animation playback.
- File size.
- Transparency.
- Orientation.
- Model scale.

## Deliverables
- ECO.glb.
- SAATHI.glb.
- Optimized textures.
- Verified animation exports.

---

# C9 — REACT THREE FIBER INTEGRATION

Status: NOT STARTED

## Objective
Display and control the 3D robots in the React frontend.

## 9.1 Technology fundamentals

Learn:
- Three.js.
- React Three Fiber.
- @react-three/drei.
- Canvas.
- Scene.
- Camera.
- Mesh.
- Lights.
- Materials.

## 9.2 Project setup

Install required packages when integration begins:

- three
- @react-three/fiber
- @react-three/drei

## 9.3 Load robot models

Learn:
- useGLTF.
- GLB loading.
- Suspense.
- Loading states.
- Error handling.
- Model positioning.

## 9.4 Camera and lighting

Configure:
- Perspective camera.
- Ambient light.
- Directional light.
- Environment lighting.
- Shadows.

## 9.5 Animation control

Learn:
- useAnimations.
- AnimationMixer.
- Animation actions.
- Animation switching.
- Animation cleanup.

## 9.6 Responsive 3D scene

Implement:
- Desktop canvas.
- Tablet layout.
- Mobile layout.
- Responsive camera.
- Appropriate model scaling.
- Reduced rendering workload.

## Deliverables
- ECO React component.
- SAATHI React component.
- Working 3D scene.
- Animation controller.

---

# C10 — CONTEXTUAL WEBSITE INTEGRATION

Status: NOT STARTED

## Objective
Integrate both companions into relevant EcoSaathi website sections.

## ECO placement

- Hero.
- Our Mission.
- How It Works.
- Daily Habits.
- Nature and waste education sections.

## SAATHI placement

- Community.
- Green Points.
- Rewards.
- Community participation sections.

## 10.1 Contextual behaviour

Examples:
- Hero loads ECO with idle animation.
- How It Works triggers ECO greeting.
- Daily Habits uses ECO for encouragement.
- Community introduces SAATHI.
- Green Points triggers SAATHI celebration.

## 10.2 Integration rules

- Use reusable React components.
- Keep robot assets separate.
- Avoid unnecessary changes to existing Track A components.
- Lazy-load large 3D assets.
- Use loading fallbacks.
- Respect mobile performance.

## Deliverables
- ECO contextual integrations.
- SAATHI contextual integrations.
- Responsive placement.

---

# C11 — FLOATING CHATBOT UI

Status: NOT STARTED

## Objective
Create a floating companion interface with robot switching.

## 11.1 Chatbot UI

Create:
- Floating chatbot button.
- Chat window.
- Header.
- Message list.
- Input field.
- Send button.
- Typing indicator.
- Close button.

## 11.2 Companion selection

Add:
- ECO selection.
- SAATHI selection.
- Active companion indicator.
- Companion switching.
- Character-specific colours.

## 11.3 Animation states

Connect chatbot events with robot animations:

- Chat opened → Greeting.
- User typing → Idle.
- User message submitted → Thinking.
- Response received → Talking.
- Task completed → Celebration.
- Microphone active → Listening.

## 11.4 Frontend states

Manage:
- Chat open/closed.
- Active companion.
- Messages.
- Loading state.
- Typing state.
- Listening state.
- Animation state.

## 11.5 Responsive interface

Implement:
- Desktop floating window.
- Mobile-friendly chat.
- Accessible controls.
- Keyboard navigation.

## Deliverables
- Floating chatbot.
- Companion switcher.
- Animation integration.

---

# C12 — VOICE INTERFACE & AI INTEGRATION

Status: NOT STARTED

## Objective
Prepare voice interaction and connect teammate-provided AI/backend services.

## 12.1 Voice frontend fundamentals

Learn:
- Microphone permissions.
- Browser media APIs.
- Speech-to-text concepts.
- Text-to-speech concepts.
- Audio playback.
- Voice interaction states.

## 12.2 Voice input

Create:
- Microphone button.
- Recording indicator.
- Listening animation.
- Transcript display.
- Error and permission states.

## 12.3 Voice output

Create:
- Audio playback controls.
- Speaking indicator.
- Talking animation.
- Stop playback.
- Voice error handling.

## 12.4 Companion intelligence integration

Frontend responsibilities:
- Send messages to teammate's APIs.
- Display received responses.
- Handle loading and error states.
- Pass conversation context where supported.
- Switch companion identity.
- Display voice responses.
- Trigger appropriate animations.

## 12.5 Contextual responses

ECO:
- Waste segregation.
- Recycling.
- Composting.
- Sustainable habits.
- Environmental activities.

SAATHI:
- Community activities.
- Green Points.
- Rewards.
- Society participation.

## Important responsibility boundary

I handle the frontend integration and interaction.

My teammate handles:
- AI model/services.
- Backend APIs.
- Server-side processing.
- AI orchestration.
- Database and backend logic.

## Deliverables
- Voice-enabled frontend.
- API integration.
- Companion-aware chat interface.

---

# C13 — FINAL OPTIMIZATION

Status: NOT STARTED

## Objective
Make the complete experience production-ready.

## 13.1 3D performance

Check:
- Polygon count.
- Draw calls.
- Texture size.
- GLB file size.
- Animation performance.
- Loading speed.
- Memory usage.

## 13.2 Frontend performance

Check:
- Lazy loading.
- Suspense fallbacks.
- Responsive canvas.
- Unnecessary re-renders.
- Component cleanup.
- Animation state management.

## 13.3 Mobile optimization

Test:
- Mobile layout.
- Touch interactions.
- Model scaling.
- Chat window.
- Voice controls.
- Animation smoothness.

## 13.4 Accessibility

Check:
- Keyboard navigation.
- Button labels.
- Screen reader support.
- Reduced-motion preference.
- Voice permission feedback.

## 13.5 Final testing

Test:
- ECO on homepage.
- ECO in waste education.
- SAATHI in community.
- Green Points explanation.
- Chatbot opening and closing.
- Companion switching.
- All six animation states.
- Voice interaction.
- Loading and error handling.
- Mobile responsiveness.

## Final deliverables

- Two finished 3D companions.
- Twelve animation actions.
- Two optimized GLB models.
- Reusable React 3D components.
- Contextual website integrations.
- Floating chatbot.
- Voice interaction frontend.
- Final integrated EcoSaathi experience.

---

# DEVELOPMENT RULES

1. Complete one practical task at a time.
2. Learn the concept before writing code.
3. Do not skip Blender fundamentals.
4. Use Blender Python when it saves repetitive work.
5. Maintain separate source files and exports.
6. Save backups before major changes.
7. Test animations before exporting.
8. Test GLB models before React integration.
9. Keep Track A independent.
10. Never assign backend implementation to me.
11. Record exact filenames and progress after each session.
12. Do not mark a task complete until it has been practically verified.

**Teaching method:**

Concept → Explanation → Demonstration → One practical task → My attempt → Review → Corrections → Next task.