window.DOCS = window.DOCS || {};

window.DOCS["usbeasts"] = `
<h2>USBeasts (2025-Present)</h2>
<div class="tags">
<strong>Software/Tools:</strong>
<span>Unity</span>
<span>C#</span>
<span>Blender</span>
<span>Aseprite</span>
<span>Affinity</span>
<span>Procreate</span>
<span>Unity Version Control</span>
</div>

<iframe src="https://www.youtube.com/embed/zbYRKMkzaAE?si=BYYCCEHQAC-oZk7x" 
    title="YouTube video player" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    referrerpolicy="strict-origin-when-cross-origin" 
    allowfullscreen></iframe>

<br>

<p style="text-align: center;">
    <a href=https://drive.google.com/drive/folders/1c8DbU_-NSJ0EaaDaGlllebkVMRups6Kl?usp=share_link"
    target="_blank">Download a playable build</a>
</p>

<br>

<h3>Game Concept</h3>
<p>USBeasts is a solo indie project inspired by battle-toy cartoons from the 2000s,
such as Beyblade and Bakugan, as well as DS and 3DS-era Pokémon games. In the
game's universe, people have discovered how to load USB sticks, called drives, with the
AIs of various monsters and summon them via holograms by plugging them into a small
wearable device known as a port. Over time, monster battling has become a highly
respected sport worldwide, and modern competitors are mostly young people who
combine its tech with their fashion and street culture, preferring monsters that are
expressive and stylish rather than hyper-optimized for battle. The game pairs a 2.5D 
gridbased chibi pixel-art overworld with real-time, top-down 3D arena battles borrowing
mechanics from fighting games, such as frame data and juggling.</p>

<br>

<h3>Story</h3>
<p>The player follows James, a young adult in his early 20s who has come into
possession of a drive containing the monster Monsoonigon. When James battles
alongside him, he slowly realizes that the monster is starting to develop its own
consciousness. Throughout the game, you climb through tournaments while deepening
your bond with your monsters, eventually discovering that all monsters can gain
sentience if they are properly cared for by their summoner, leading James to urge others
to see them as more than just gladiators for battle. This project is very dear to my heart:
beyond expressing nostalgia for my childhood in the 2000s, USBeasts is a way to
immortalize my best friend, who passed away in 2024 at only 21 years old. James is
based on him, and I attempt to capture his essence and personality through James's
dialogue and artwork.</p>

<br>

<h3>Technical Breakdown</h3>
<p>This build is a vertical slice of combat, allowing one or two players to
select one of five test drives and fight against each other or a COM.</p>

<p>Under the hood, I built a combat system where each individual move stores an animation clip, 
a timeline of events (like spawning hitboxes and hurtboxes), and behavior data.</p>

<p>I also created a custom Unity Editor Move Previewer window that lets me scrub through a 
move's animation and inspect its detectors.</p>

<p>Characters string moves together using move sequences, which
advance or branch into other sequences based on conditions like queued inputs,
grounded state, or animation completion.</p>

<p>Instead of using Unity's built-in physics, I also
created a custom kinematic character controller with tunable gravity arcs and launch
decay to make movement deterministic and prevent characters from infinitely getting
juggled.</p>

<br>

<h3>Concept Art</h3>
<div class="carousel">
<img src="/assets/images/usbeasts/Monsoonigon.jpg" alt="Monsoonigon" data-caption="Monsoonigon">
<img src="/assets/images/usbeasts/Harvester.jpg" alt="Harvester" data-caption="Harvester">
<img src="/assets/images/usbeasts/Combustioneer.jpg" alt="Combustioneer" data-caption="Combustioneer">
<img src="/assets/images/usbeasts/Mantigore.jpg" alt="Mantigore" data-caption="Mantigore">
<img src="/assets/images/usbeasts/Motifs.jpg" alt="Motifs" data-caption="Motifs">
<img src="/assets/images/usbeasts/James.jpg" alt="James" data-caption="James">
</div>

<br>

<h3>Third-Party Contributions</h3>
<ul>
    <li>Crypto, Mr. Snuggles, and Mutant models are from Mixamo.</li>
    <li>All animations (except for Crypto and Firulais) are from Mixamo.</li>
    <li>Crypto animations by Alexandre Wolff.</li>
    <li>Firulais model and animations by PROTOFACTOR Inc.</li>
</ul>
`;