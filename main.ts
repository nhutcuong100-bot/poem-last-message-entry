import{writeFileSync as w}from"node:fs";
const o=process.env["MAKEFUN_OUTPUT_DIR"];
const p=`You were three streets away when I typed it,
parked outside your building with the lights off,
engine ticking cool, 11:47 on the dash.
I miss you. Three words. I read them back
until they stopped sounding like mine.

My thumb hovered over Send for so long
the screen went dark, and in the black glass
I saw my own face looking back at me —
older than the boy who used to knock
and wait for your door to open.

I drove home with the message still in my pocket,
still warm, still unsent, still true.
Some nights I take it out just to make sure
it's still there. It is. It always is.
It is the truest thing I own
that no one has ever read.`;
w(o+"/entry.txt",p);
