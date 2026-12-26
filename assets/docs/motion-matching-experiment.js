window.DOCS = window.DOCS || {};

window.DOCS["motion-matching-experiment"] = `
<h2>Motion Matching Experiment (2025-Present)</h2>

<div class="tags">
<strong>Software/Tools:</strong>
<span>Unity</span>
<span>C#</span>
<span>Affinity</span>
<span>Unity Version Control</span>
</div>

<iframe src="https://www.youtube.com/embed/cPKTG-1MSq4?si=FXwfyp5OmgEzjnip" 
    title="YouTube video player" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    referrerpolicy="strict-origin-when-cross-origin" 
    allowfullscreen></iframe>

<br>

<p style="text-align: center;">
    <a href="https://drive.google.com/drive/folders/1JK5X48oKXmKnJ9nNbc2MNEy-e3MpzHLj?usp=sharing"
    target="_blank">Download a playable build</a>
</p>

<br>

<h3>Background</h3>
<p>This project showcases my implementation of motion matching in Unity from
scratch. Normally, characters in video games are animated via state machines, using
individual animation clips for every variation of a character’s movement. This gets messy
fast when trying to make characters move realistically, since in real life we
microscopically adjust our movements every fraction of a second—meaning a manually
wired state machine would have to account for every tiny permutation in how we move.
Motion matching takes a completely different, data-driven approach. Instead of telling the
character what specific animation to play and when, you feed raw motion-capture clips
into a database that records data for every frame, such as trajectory, velocity, and bone
positions and rotations. At runtime, the system constantly compares the character’s
current movement against the database to find the single frame that best fits the intended
motion, blending smoothly into that pose.
I became obsessed with this technology during my undergrad, after spending years trying to
create realistic human locomotion in Unity. This approach felt like a revelation, capturing
all the tiny, unconscious adjustments in how people actually turn, shift their weight, and
coordinate their steps in real life. Movement feels grounded and realistic while still
remaining responsive. To me, it finally felt like the bridge between player input and real
human motion.</p>

<br>

<h3>Technical Breakdown</h3>
<p>In my implementation, a trajectory is a list of future positions representing the
character's predicted path from player input, simulated like a rope that becomes taut
when pulled straight and creates slack when curved, with the spacing between nodes
signifying intended speed. The trajectory generator can also be tuned based on the
desired action—for example, walking produces tighter turns than jogging. The points of
data used for comparisons are called "features" (such as bone rotation, bone position,
and current velocity), and each feature can be weighted differently to control how much it
affects the cost of a prospective match. I also built a filtering system, so only frames from
relevant animations are searched based on the current action, such as walking or jogging.
Right now, the database uses a naive linear search, which I plan to replace with a k-d tree
for faster lookups. I also spent significant time developing a UI window concept for
motion databases that lets you visualize animations and their recorded feature data; I built
it before the current iteration of my system, so the two aren't compatible yet, though
integrating them should be straightforward.</p>

<br>

<h3>Next Steps</h3>
<p>As the sole developer of this project, this represents a system I have been refining
over several iterations. I am pleased with where it stands now, though it is far from
finished. Next, I hope to extend the system beyond basic locomotion into actions like
combat, parkour, and environmental interaction. The biggest lesson I learned was how
unforgiving real-time performance is. Early versions lagged whenever the database grew
too large, and unbalanced feature weights caused awkward movements. Trimming
redundant frames, testing different feature weight configurations, and tuning how the
trajectory reacts to input taught me just how tricky (but effective) data-driven animation
can be.</p>

<br>

<h3>Third-Party Contributions</h3>
<ul>
    <li>Look Animator asset by FImpossible Creations used for head IK.</li>
    <li>Motion capture clips from Kinematica, a sample project by Unity that never officially released.</li>
</ul>
`;