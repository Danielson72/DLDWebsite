import type { Study } from '../types';

// The 3D model in public/studies/flat-earth/model keeps its own copy of the
// verses and part notes (verses.js, data.js). Change both when you edit one.
const study: Study = {
  slug: 'flat-earth',
  status: 'draft',
  title: 'The Flat Earth Question',
  question: 'What do the Bible, the old maps and the ancient books describe?',
  summary:
    'The verses, the maps and the writings outside the Bible, gathered in one study with a 3D model to explore.',
  order: 10,
  updated: '2026-12-30',
  explore: {
    title: 'The world in 3D',
    description:
      'Turn it, zoom in, and tap any part to see the verse, book or map behind it. Start with the Bible version and press The Flood.',
    href: '/studies/flat-earth/model/',
    poster: '/studies/flat-earth/model-poster.webp',
  },
  sections: [
    {
      kind: 'text',
      heading: 'What Scripture says about the shape of the world',
      blocks: [
        'These are the passages people bring to this question, grouped by the part of the world they describe.',
        {
          type: 'group',
          title: 'The earth, set and stretched out',
          open: true,
          blocks: [
            {
              type: 'verse',
              text: '“Thus says the Lord GOD: ‘This is Jerusalem; I have set her in the midst of the nations and the countries all around her.',
              reference: 'Ezekiel 5:5',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'As far as the east is from the west, So far has He removed our transgressions from us.',
              reference: 'Psalm 103:12',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'To Him who laid out the earth above the waters, For His mercy endures forever;',
              reference: 'Psalm 136:6',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'For this they willfully forget: that by the word of God the heavens were of old, and the earth standing out of water and in the water,',
              reference: '2 Peter 3:5',
              verses: 1,
            },
            {
              type: 'references',
              label: 'Quoted under “Two ways of reading the same verse”',
              items: ['Isaiah 40:22', 'Psalm 93:1'],
            },
            {
              type: 'references',
              label: 'Also read',
              items: ['Isaiah 42:5', 'Psalm 96:10', '1 Chronicles 16:30', 'Proverbs 30:4'],
            },
          ],
        },
        {
          type: 'group',
          title: 'Corners and ends',
          blocks: [
            {
              type: 'verse',
              text: 'He will set up a banner for the nations, And will assemble the outcasts of Israel, And gather together the dispersed of Judah From the four corners of the earth.',
              reference: 'Isaiah 11:12',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'For He looks to the ends of the earth, And sees under the whole heavens,',
              reference: 'Job 28:24',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'Again, the devil took Him up on an exceedingly high mountain, and showed Him all the kingdoms of the world and their glory.',
              reference: 'Matthew 4:8',
              verses: 1,
            },
            {
              type: 'references',
              label: 'Quoted under “Two ways of reading the same verse”',
              items: ['Revelation 7:1'],
            },
            {
              type: 'references',
              label: 'Also read',
              items: ['Revelation 20:8', 'Daniel 4:10-11', 'Revelation 1:7'],
            },
          ],
        },
        {
          type: 'group',
          title: 'Pillars and foundations',
          blocks: [
            {
              type: 'verse',
              text: 'He raises the poor from the dust And lifts the beggar from the ash heap, To set them among princes And make them inherit the throne of glory. “For the pillars of the earth are the LORD’s, And He has set the world upon them.',
              reference: '1 Samuel 2:8',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'He shakes the earth out of its place, And its pillars tremble;',
              reference: 'Job 9:6',
              verses: 1,
            },
            {
              type: 'verse',
              text: '“Where were you when I laid the foundations of the earth? Tell Me, if you have understanding. Who determined its measurements? Surely you know! Or who stretched the line upon it? To what were its foundations fastened? Or who laid its cornerstone,',
              reference: 'Job 38:4-6',
              verses: 3,
            },
            {
              type: 'verse',
              text: 'The earth and all its inhabitants are dissolved; I set up its pillars firmly. Selah',
              reference: 'Psalm 75:3',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'Who cover Yourself with light as with a garment, Who stretch out the heavens like a curtain. He lays the beams of His upper chambers in the waters, Who makes the clouds His chariot, Who walks on the wings of the wind, Who makes His angels spirits, His ministers a flame of fire. You who laid the foundations of the earth, So that it should not be moved forever,',
              reference: 'Psalm 104:2-5',
              verses: 4,
            },
            {
              type: 'references',
              label: 'Quoted under “Two ways of reading the same verse”',
              items: ['Job 26:7'],
            },
            {
              type: 'references',
              label: 'Also read',
              items: ['Isaiah 24:18', 'Jeremiah 31:37'],
            },
          ],
        },
        {
          type: 'group',
          title: 'The firmament and the waters above',
          blocks: [
            {
              type: 'verse',
              text: 'With Him, have you spread out the skies, Strong as a cast metal mirror?',
              reference: 'Job 37:18',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'The likeness of the firmament above the heads of the living creatures was like the color of an awesome crystal, stretched out over their heads.',
              reference: 'Ezekiel 1:22',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'and they saw the God of Israel. And there was under His feet as it were a paved work of sapphire stone, and it was like the very heavens in its clarity.',
              reference: 'Exodus 24:10',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'Praise Him, you heavens of heavens, And you waters above the heavens!',
              reference: 'Psalm 148:4',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'Before the throne there was a sea of glass, like crystal. And in the midst of the throne, and around the throne, were four living creatures full of eyes in front and in back.',
              reference: 'Revelation 4:6',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'Thick clouds cover Him, so that He cannot see, And He walks above the circle of heaven.’',
              reference: 'Job 22:14',
              verses: 1,
            },
            {
              type: 'references',
              label: 'Quoted under “Two ways of reading the same verse”',
              items: ['Genesis 1:6-8'],
            },
          ],
        },
        {
          type: 'group',
          title: 'Windows, doors and storehouses',
          blocks: [
            {
              type: 'verse',
              text: 'In the six hundredth year of Noah’s life, in the second month, the seventeenth day of the month, on that day all the fountains of the great deep were broken up, and the windows of heaven were opened.',
              reference: 'Genesis 7:11',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'The fountains of the deep and the windows of heaven were also stopped, and the rain from heaven was restrained.',
              reference: 'Genesis 8:2',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'Yet He had commanded the clouds above, And opened the doors of heaven,',
              reference: 'Psalm 78:23',
              verses: 1,
            },
            {
              type: 'verse',
              text: '“Have you entered the treasury of snow, Or have you seen the treasury of hail,',
              reference: 'Job 38:22',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'He gathers the waters of the sea together as a heap; He lays up the deep in storehouses.',
              reference: 'Psalm 33:7',
              verses: 1,
            },
            {
              type: 'references',
              label: 'Also read',
              items: ['Malachi 3:10'],
            },
          ],
        },
        {
          type: 'group',
          title: 'Sun, moon and stars',
          blocks: [
            {
              type: 'verse',
              text: 'Then God said, “Let there be lights in the firmament of the heavens to divide the day from the night; and let them be for signs and seasons, and for days and years; and let them be for lights in the firmament of the heavens to give light on the earth”; and it was so. Then God made two great lights: the greater light to rule the day, and the lesser light to rule the night. He made the stars also. God set them in the firmament of the heavens to give light on the earth,',
              reference: 'Genesis 1:14-17',
              verses: 4,
            },
            {
              type: 'verse',
              text: 'Their line has gone out through all the earth, And their words to the end of the world. In them He has set a tabernacle for the sun, Which is like a bridegroom coming out of his chamber, And rejoices like a strong man to run its race. Its rising is from one end of heaven, And its circuit to the other end; And there is nothing hidden from its heat.',
              reference: 'Psalm 19:4-6',
              verses: 3,
            },
            {
              type: 'verse',
              text: 'The sun also rises, and the sun goes down, And hastens to the place where it arose.',
              reference: 'Ecclesiastes 1:5',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'Then Joshua spoke to the LORD in the day when the LORD delivered up the Amorites before the children of Israel, and he said in the sight of Israel: “Sun, stand still over Gibeon; And Moon, in the Valley of Aijalon.” So the sun stood still, And the moon stopped, Till the people had revenge Upon their enemies. Is this not written in the Book of Jasher? So the sun stood still in the midst of heaven, and did not hasten to go down for about a whole day.',
              reference: 'Joshua 10:12-13',
              verses: 2,
            },
            {
              type: 'verse',
              text: 'Behold, I will bring the shadow on the sundial, which has gone down with the sun on the sundial of Ahaz, ten degrees backward.” So the sun returned ten degrees on the dial by which it had gone down.',
              reference: 'Isaiah 38:8',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'The sun and moon stood still in their habitation; At the light of Your arrows they went, At the shining of Your glittering spear.',
              reference: 'Habakkuk 3:11',
              verses: 1,
            },
            {
              type: 'references',
              label: 'Also read',
              items: [
                'Job 9:8-9',
                'Revelation 6:13-14',
                '2 Kings 20:9-11',
                'Psalm 136:7-9',
                'Job 38:31-33',
                'Isaiah 13:10',
                'Matthew 24:29',
              ],
            },
          ],
        },
        {
          type: 'group',
          title: 'The seas and the deep',
          blocks: [
            {
              type: 'verse',
              text: 'The earth is the LORD’s, and all its fullness, The world and those who dwell therein. For He has founded it upon the seas, And established it upon the waters.',
              reference: 'Psalm 24:1-2',
              verses: 2,
            },
            {
              type: 'verse',
              text: 'He drew a circular horizon on the face of the waters, At the boundary of light and darkness. The pillars of heaven tremble, And are astonished at His rebuke.',
              reference: 'Job 26:10-11',
              verses: 2,
            },
            {
              type: 'verse',
              text: 'When He prepared the heavens, I was there, When He drew a circle on the face of the deep, When He established the clouds above, When He strengthened the fountains of the deep, When He assigned to the sea its limit, So that the waters would not transgress His command, When He marked out the foundations of the earth,',
              reference: 'Proverbs 8:27-29',
              verses: 3,
            },
            {
              type: 'verse',
              text: 'You have set a boundary that they may not pass over, That they may not return to cover the earth.',
              reference: 'Psalm 104:9',
              verses: 1,
            },
            {
              type: 'references',
              label: 'Also read',
              items: ['Job 38:16-17', 'Exodus 20:4'],
            },
          ],
        },
        {
          type: 'group',
          title: 'Sheol and under the earth',
          blocks: [
            {
              type: 'verse',
              text: 'I went down to the moorings of the mountains; The earth with its bars closed behind me forever; Yet You have brought up my life from the pit, O LORD, my God.',
              reference: 'Jonah 2:6',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'If I ascend into heaven, You are there; If I make my bed in hell, behold, You are there.',
              reference: 'Psalm 139:8',
              verses: 1,
            },
            {
              type: 'verse',
              text: 'They are higher than heaven—what can you do? Deeper than Sheol—what can you know? Their measure is longer than the earth And broader than the sea.',
              reference: 'Job 11:8-9',
              verses: 2,
            },
            {
              type: 'references',
              label: 'Also read',
              items: ['Proverbs 9:18', 'Isaiah 14:13-15', 'Numbers 16:32-33', 'Philippians 2:10'],
            },
          ],
        },
        {
          type: 'group',
          title: 'Heaven above the heavens',
          blocks: [
            {
              type: 'verse',
              text: '“But will God indeed dwell on the earth? Behold, heaven and the heaven of heavens cannot contain You. How much less this temple which I have built!',
              reference: '1 Kings 8:27',
              verses: 1,
            },
            {
              type: 'references',
              label: 'Also read',
              items: ['Isaiah 66:1', 'Amos 9:6', '2 Corinthians 12:2'],
            },
          ],
        },
      ],
    },
    {
      kind: 'readings',
      heading: 'Two ways of reading the same verse',
      blocks: [
        'Bible-believing readers land on both sides. Here is each case at its best.',
        {
          type: 'verse',
          text: 'He stretches out the north over empty space; He hangs the earth on nothing.',
          reference: 'Job 26:7',
          verses: 1,
        },
        {
          type: 'comparison',
          sides: [
            {
              name: 'Flat earth readers',
              text: 'The earth rests on God’s power alone. The same book speaks of the earth’s pillars (9:6) and foundations (38:4), so “nothing” means no visible support under a fixed earth.',
            },
            {
              name: 'Globe readers',
              text: 'A body hanging in empty space is what a planet is. Many see this as ahead of its time, and take the pillars as poetry.',
            },
          ],
        },
        {
          type: 'verse',
          text: 'It is He who sits above the circle of the earth, And its inhabitants are like grasshoppers, Who stretches out the heavens like a curtain, And spreads them out like a tent to dwell in.',
          reference: 'Isaiah 40:22',
          verses: 1,
        },
        {
          type: 'comparison',
          sides: [
            {
              name: 'Flat earth readers',
              text: 'A circle is flat, like a coin, with a tent of sky over it. A tent needs a floor.',
            },
            {
              name: 'Globe readers',
              text: 'A circle is how a globe looks from above, whichever side you see. Others say the word describes the horizon and teaches no shape at all.',
            },
          ],
        },
        {
          type: 'verse',
          text: 'Then God said, “Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.” Thus God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament; and it was so. And God called the firmament Heaven. So the evening and the morning were the second day.',
          reference: 'Genesis 1:6-8',
          verses: 3,
        },
        {
          type: 'comparison',
          sides: [
            {
              name: 'Flat earth readers',
              text: 'The firmament is a solid dome. Paul H. Seely argued in the Westminster Theological Journal that this is what the first readers understood.',
            },
            {
              name: 'Globe readers',
              text: 'The NKJV footnote gives “expanse”. The text describes the sky as it looks to someone standing under it.',
            },
          ],
        },
        {
          type: 'verse',
          text: 'After these things I saw four angels standing at the four corners of the earth, holding the four winds of the earth, that the wind should not blow on the earth, on the sea, or on any tree.',
          reference: 'Revelation 7:1',
          verses: 1,
        },
        {
          type: 'comparison',
          sides: [
            {
              name: 'Flat earth readers',
              text: 'Four corners are real places at the edge of the land. Ferguson drew a square earth for this verse.',
            },
            {
              name: 'Globe readers',
              text: 'North, south, east and west. We still say “the four corners of the earth”, and Isaiah’s Hebrew says “wings”.',
            },
          ],
        },
        {
          type: 'verse',
          text: 'The LORD reigns, He is clothed with majesty; The LORD is clothed, He has girded Himself with strength. Surely the world is established, so that it cannot be moved.',
          reference: 'Psalm 93:1',
          verses: 1,
        },
        {
          type: 'comparison',
          sides: [
            {
              name: 'Flat earth readers',
              text: 'The earth does not move. The sun does, which is why Joshua told the sun to stand still.',
            },
            {
              name: 'Globe readers',
              text: 'The world is secure under God’s rule. Psalm 16:8 uses the same language of a man who shall not be moved, and he still walks.',
            },
          ],
        },
        {
          type: 'verse',
          text: 'I tell you, in that night there will be two men in one bed: the one will be taken and the other will be left. Two women will be grinding together: the one will be taken and the other left. Two men will be in the field: the one will be taken and the other left.”',
          reference: 'Luke 17:34-36',
          verses: 3,
        },
        {
          type: 'comparison',
          sides: [
            {
              name: 'Flat earth readers',
              text: 'Every eye will see Him at once (Revelation 1:7), which fits a single flat stage.',
            },
            {
              name: 'Globe readers',
              text: 'At one moment some are in bed and others are at work in the field, which fits day and night at once.',
            },
          ],
        },
      ],
    },
    {
      kind: 'history',
      heading: 'Seven pictures of the world, part by part',
      blocks: [
        'The 3D model has seven versions, because the sources don’t describe one design. Each one is laid out here with its sources, and with a note wherever a shape or a number had to be guessed.',
        {
          type: 'group',
          title: 'The Bible: Genesis to Revelation',
          blocks: [
            'The world as the Hebrew Bible and New Testament describe it, word pictures taken at face value.',
            {
              type: 'entries',
              items: [
                {
                  name: 'Day',
                  text: 'The sun leaves its “tabernacle” at one end of heaven and runs its circuit to the other end.',
                },
                {
                  name: 'Night',
                  text: 'It “hastens to the place where it arose”. The moon and stars rule the dark.',
                },
                {
                  name: 'Rain',
                  text: 'The firmament holds back waters above. Windows open to let them down.',
                },
                {
                  name: 'Support',
                  text: 'Pillars and foundations hold the earth, which is also “founded upon the seas”.',
                },
                {
                  name: 'Under it all',
                  text: 'The great deep, Sheol, and the moorings of the mountains.',
                },
              ],
            },
            {
              type: 'entries',
              items: [
                {
                  name: 'The circle of the earth',
                  text: 'A round, settled land with Jerusalem in the middle of the nations. Filling a gap: No verse gives a size or draws a map. The coastlines here are the modern ones around Jerusalem, out to where Tarshish and Sheba would sit.',
                  source: 'Isaiah 40:22; Ezekiel 5:5; Isaiah 42:5; Psalm 93:1; 1 Chronicles 16:30',
                },
                {
                  name: 'The four corners',
                  text: 'Four angels stand at the ends of the land and hold the winds. Filling a gap: The Hebrew word in Isaiah is literally “wings”. Putting them at the edge of a disc is a choice.',
                  source: 'Revelation 7:1; Isaiah 11:12; Revelation 20:8; Job 28:24',
                },
                {
                  name: 'The seas and their limit',
                  text: 'The sea is gathered, bounded, and closed by a circle drawn on the face of the deep. Filling a gap: A ring of ocean outside the land is read from Job 26:10 and Proverbs 8:27, and matches neighboring cultures. No verse states it outright.',
                  source: 'Job 26:10-11; Proverbs 8:27-29; Psalm 104:9; Psalm 33:7',
                },
                {
                  name: 'The firmament',
                  text: 'A solid-looking expanse stretched over the earth, dividing water from water. Filling a gap: The dome shape and height are guesses. The texts say stretched like a curtain, strong as a metal mirror, clear as crystal.',
                  source: 'Genesis 1:6-8; Job 37:18; Ezekiel 1:22; Exodus 24:10; Psalm 104:2-5',
                },
                {
                  name: 'The windows of heaven',
                  text: 'Openings in the firmament for rain, flood and blessing. Filling a gap: Their number and position are not given. Eight are drawn.',
                  source: 'Genesis 7:11; Genesis 8:2; Malachi 3:10; Isaiah 24:18; Psalm 78:23',
                },
                {
                  name: 'The waters above',
                  text: 'A sea held up over the firmament. Filling a gap: The thickness is a guess.',
                  source:
                    'Genesis 1:6-8; Psalm 148:4; Revelation 4:6; Jubilees 2:4; 2 Esdras 6:41-42',
                },
                {
                  name: 'The heaven of heavens',
                  text: 'God’s throne, above every other heaven. Filling a gap: Drawn as light only. Solomon says no heaven can contain Him.',
                  source: 'Isaiah 66:1; 1 Kings 8:27; Psalm 104:2-5; 2 Corinthians 12:2; Amos 9:6',
                },
                {
                  name: 'The sun and its tabernacle',
                  text: 'The greater light, with a tent to come out of and a circuit to run. Filling a gap: How it gets back to the east at night is not said. Here it passes under the earth.',
                  source:
                    'Psalm 19:4-6; Ecclesiastes 1:5; Genesis 1:14-17; Joshua 10:12-13; 2 Kings 20:9-11; Isaiah 38:8; Habakkuk 3:11',
                },
                {
                  name: 'The moon',
                  text: 'The lesser light, set to rule the night. Filling a gap: Its path is copied from the sun’s.',
                  source: 'Genesis 1:14-17; Psalm 136:7-9; Isaiah 13:10',
                },
                {
                  name: 'The stars',
                  text: 'Set in the firmament, named, led out in season, and able to fall. Filling a gap: The pattern is random apart from a turning sky.',
                  source: 'Job 9:8-9; Job 38:31-33; Matthew 24:29; Revelation 6:13-14',
                },
                {
                  name: 'The storehouses',
                  text: 'Treasuries of snow and hail kept in heaven. Filling a gap: Placed just under the firmament.',
                  source: 'Job 38:22; Psalm 33:7; 1 Enoch 41:4',
                },
                {
                  name: 'The pillars of heaven',
                  text: 'Mountains at the edge that seem to carry the sky. Filling a gap: Job names the pillars of heaven but does not say they are mountains. That is a common reading.',
                  source: 'Job 26:10-11; Matthew 4:8; Daniel 4:10-11',
                },
                {
                  name: 'The pillars of the earth',
                  text: 'The world is set on pillars that belong to the LORD. Filling a gap: The number is not given. Seven are drawn.',
                  source: '1 Samuel 2:8; Job 9:6; Psalm 75:3',
                },
                {
                  name: 'The foundations',
                  text: 'Laid, measured and lined like a building, with a cornerstone. Filling a gap: The stone block is a picture of the building language.',
                  source: 'Job 38:4-6; Psalm 104:2-5; Jeremiah 31:37; Isaiah 24:18',
                },
                {
                  name: 'The great deep',
                  text: 'Water under the earth, with fountains that broke open in the Flood. Filling a gap: Its depth is a guess.',
                  source:
                    'Psalm 24:1-2; Psalm 136:6; Genesis 7:11; Exodus 20:4; 2 Peter 3:5; Job 38:16-17',
                },
                {
                  name: 'Sheol, the pit',
                  text: 'The place of the dead, far below, with gates and bars. Filling a gap: Always “down”, never mapped. The cavern shape is a guess.',
                  source:
                    'Numbers 16:32-33; Jonah 2:6; Isaiah 14:13-15; Job 11:8-9; Psalm 139:8; Proverbs 9:18; Philippians 2:10; Job 38:16-17',
                },
              ],
            },
          ],
        },
        {
          type: 'group',
          title: '1 Enoch: About 300 to 100 BC',
          blocks: [
            'The most detailed Jewish sky map to survive, with gates for the sun and winds. Outside the canon of most churches; Jude 14 quotes the book.',
            {
              type: 'entries',
              items: [
                {
                  name: 'Day',
                  text: 'The sun rides a wind-driven chariot out of one of six eastern gates and into the matching western gate.',
                },
                {
                  name: 'Night',
                  text: 'It goes down and “returns through the north” to reach the east again.',
                },
                {
                  name: 'Seasons',
                  text: 'The sun moves about a month at a time from gate to gate.',
                },
                {
                  name: 'Longest day',
                  text: '12 parts day to 6 parts night at the sixth gate; the reverse at the first.',
                },
                {
                  name: 'Wind',
                  text: 'Twelve portals, three on each side of the sky.',
                },
              ],
            },
            {
              type: 'entries',
              items: [
                {
                  name: 'The earth and its cornerstone',
                  text: 'A disc resting on a cornerstone, borne by four winds. Filling a gap: Coastlines are modern, centered on Jerusalem.',
                  source: '1 Enoch 18:2; 1 Enoch 18:1; 1 Enoch 69:17',
                },
                {
                  name: 'Six sunrise gates',
                  text: 'The sun starts the year in the fourth gate and shifts up and down the row. Filling a gap: The spacing is read from the arc of sunrise points on the horizon.',
                  source: '1 Enoch 72:3; 1 Enoch 72:5',
                },
                {
                  name: 'Six sunset gates',
                  text: 'Each matches the gate directly across the sky.',
                  source: '1 Enoch 72:3; 1 Enoch 17:4',
                },
                {
                  name: 'Twelve wind gates',
                  text: 'Three gates in each quarter let out good and harmful winds.',
                  source: '1 Enoch 34:2; 1 Enoch 18:3',
                },
                {
                  name: 'The sun’s chariot',
                  text: 'Driven by wind. Later books add a crowned driver and a phoenix. Filling a gap: The books disagree: 1 Enoch sends it back through the north, 2 Enoch under the earth. This model follows 1 Enoch.',
                  source: '1 Enoch 72:5; 1 Enoch 69:20; 3 Baruch 6; 2 Enoch, on the sun',
                },
                {
                  name: 'The moon',
                  text: 'Rises and sets in the same gates as the sun.',
                  source: '1 Enoch 72:3; 1 Enoch 69:20',
                },
                {
                  name: 'The vault of heaven',
                  text: 'Stretched out by the winds, resting on the ends of the earth. Filling a gap: A dome, because it is called a vault that rests on the edges.',
                  source: '1 Enoch 18:3; 1 Enoch 33:2; 3 Baruch 2',
                },
                {
                  name: 'The seven heavens',
                  text: 'Counted out in 2 Enoch: a great sea and snow stores first, Paradise in the third, sun and moon in the fourth, the throne in the seventh. Filling a gap: 1 Enoch does not number the heavens. 3 Baruch counts five.',
                  source: '2 Enoch 3; Testament of Levi 2; Testament of Levi 3; 2 Corinthians 12:2',
                },
                {
                  name: 'The river of fire',
                  text: 'Fire in the far west that receives the setting sun. Filling a gap: Its course is a guess.',
                  source: '1 Enoch 17:4; 1 Enoch 17:5',
                },
                {
                  name: 'The great sea',
                  text: 'The waters around the land, and the mouth of the deep.',
                  source: '1 Enoch 17:5; 1 Enoch 17:8',
                },
                {
                  name: 'The hollow places',
                  text: 'Rooms in a western mountain where the spirits of the dead wait.',
                  source: '1 Enoch 22:3',
                },
                {
                  name: 'The prison of the stars',
                  text: 'Past the edge: no sky above, no ground beneath. Filling a gap: Set to the south-west, beyond the rim.',
                  source: '1 Enoch 18:12; 1 Enoch 18:14',
                },
              ],
            },
            {
              type: 'source-quote',
              text: '“I saw the treasuries of all the winds: I saw how He had furnished with them the whole creation and the firm foundations of the earth.”',
              source: '1 Enoch 18:1. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And through that oath the sun and moon complete their course, And deviate not from their ordinance from eternity to eternity.”',
              source: '1 Enoch 69:20. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“I saw the mouths of all the rivers of the earth and the mouth of the deep.”',
              source: '1 Enoch 17:8. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And beyond that abyss I saw a place which had no firmament of the heaven above, and no firmly founded earth beneath it…”',
              source: '1 Enoch 18:12. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
          ],
        },
        {
          type: 'group',
          title: 'Babylon: About 1000 to 500 BC',
          blocks: [
            'Built from the oldest world map known, a clay tablet in the British Museum, and the creation epic Enuma Elish.',
            {
              type: 'entries',
              items: [
                {
                  name: 'Day',
                  text: 'The sun comes out through a great gate on one side of heaven and leaves by the other.',
                },
                {
                  name: 'Night',
                  text: 'The moon god is given charge of the night and marks the month.',
                },
                {
                  name: 'Rain',
                  text: 'Half of the sea monster Tiamat roofs the sky. A bolt and a watchman hold her waters in.',
                },
                {
                  name: 'The edge',
                  text: 'The Bitter River circles the land. Eight regions lie past it.',
                },
                {
                  name: 'Under it all',
                  text: 'The Deep, home of Ea.',
                },
              ],
            },
            {
              type: 'entries',
              items: [
                {
                  name: 'The disc of the land',
                  text: 'Babylonia drawn as a circle, with cities and countries marked by small rings. Filling a gap: The tablet is a plan view. Its thickness here is a guess.',
                  source: 'Babylonian Map of the World, British Museum 92687',
                },
                {
                  name: 'Babylon',
                  text: 'A long rectangle across the Euphrates, near the center.',
                  source: 'Babylonian Map of the World, British Museum 92687',
                },
                {
                  name: 'The Euphrates',
                  text: 'Runs from the northern mountains down to the marshes.',
                  source: 'Babylonian Map of the World, British Museum 92687',
                },
                {
                  name: 'The Bitter River',
                  text: 'The ring of salt water, called marratu on the tablet.',
                  source: 'Babylonian Map of the World, British Museum 92687',
                },
                {
                  name: 'The eight outer regions',
                  text: 'Triangles past the water, each with a short description on the back of the tablet. Filling a gap: Part of the tablet is broken. Eight is the usual restoration.',
                  source: 'Babylonian Map of the World, British Museum 92687',
                },
                {
                  name: 'Where the sun is not seen',
                  text: 'The north-eastern region.',
                  source: 'Babylonian Map of the World, British Museum 92687',
                },
                {
                  name: 'The covering for heaven',
                  text: 'Half of Tiamat’s body, holding back water. Filling a gap: The dome shape is a guess. The poem says covering.',
                  source: 'Enuma Elish, tablet IV',
                },
                {
                  name: 'The gates and bolts',
                  text: 'Gates on both sides of heaven for the sun.',
                  source: 'Enuma Elish, tablet V',
                },
                {
                  name: 'The sun, Shamash',
                  text: 'Crosses the sky from gate to gate. Filling a gap: Its night journey is a guess.',
                  source:
                    'Enuma Elish, tablet V; Babylonian Map of the World, British Museum 92687',
                },
                {
                  name: 'The moon, Sin',
                  text: 'Keeper of night and month.',
                  source: 'Enuma Elish, tablet V',
                },
                {
                  name: 'The stations of the stars',
                  text: 'Marduk fixes the stars and divides the year.',
                  source: 'Enuma Elish, tablet V',
                },
                {
                  name: 'The Deep',
                  text: 'Fresh water under the earth, where Ea lives. Filling a gap: Drawn as a layer below the disc.',
                  source: 'Enuma Elish, tablet IV',
                },
              ],
            },
            {
              type: 'source-quote',
              text: '“shows the world as a disc, surrounded by a ring of water called the ‘Bitter River’”',
              source:
                'Babylonian Map of the World, British Museum 92687. Clay tablet, about 700 to 500 BC; museum description',
            },
            {
              type: 'source-quote',
              text: '“6 (or 7) beru in between”',
              source:
                'Babylonian Map of the World, British Museum 92687. Distance written between the outer regions',
            },
            {
              type: 'source-quote',
              text: '“Where Shamash is not seen”',
              source:
                'Babylonian Map of the World, British Museum 92687. Label on the north-eastern outer region; Shamash is the sun god',
            },
            {
              type: 'source-quote',
              text: '“He split her up like a flat fish into two halves; One half of her he stablished as a covering for heaven. He fixed a bolt, he stationed a watchman, And bade them not to let her waters come forth.”',
              source:
                'Enuma Elish, tablet IV. Older than 1000 BC; Enuma Elish, tr. L. W. King, 1902',
            },
            {
              type: 'source-quote',
              text: '“He opened great gates on both sides, He made strong the bolt on the left and on the right.”',
              source:
                'Enuma Elish, tablet V. Older than 1000 BC; Enuma Elish, tr. L. W. King, 1902',
            },
            {
              type: 'source-quote',
              text: '“The Moon-god he caused to shine forth, the night he entrusted to him.”',
              source:
                'Enuma Elish, tablet V. Older than 1000 BC; Enuma Elish, tr. L. W. King, 1902',
            },
            {
              type: 'source-quote',
              text: '“He (Marduk) made the stations for the great gods; The stars, their images, as the stars of the Zodiac, he fixed.”',
              source:
                'Enuma Elish, tablet V. Older than 1000 BC; Enuma Elish, tr. L. W. King, 1902',
            },
            {
              type: 'source-quote',
              text: '“And over against the Deep he set the dwelling of Nudimmud. And the lord measured the structure of the Deep…”',
              source:
                'Enuma Elish, tablet IV. Older than 1000 BC; Enuma Elish, tr. L. W. King, 1902. Nudimmud is a name of Ea, god of the deep',
            },
          ],
        },
        {
          type: 'group',
          title: 'Egypt: About 2400 to 900 BC',
          blocks: [
            'The sky is a goddess, the ground is a god, and the sun is reborn each morning. Modeled on the Greenfield Papyrus.',
            {
              type: 'entries',
              items: [
                {
                  name: 'Day',
                  text: 'The sun sails by boat along Nut’s body, from east to west.',
                },
                {
                  name: 'Night',
                  text: 'Nut swallows it at dusk. It travels through her body.',
                },
                {
                  name: 'Morning',
                  text: 'She gives birth to it again in the east.',
                },
                {
                  name: 'Support',
                  text: 'Shu, the air, stands between and holds the sky off the ground.',
                },
                {
                  name: 'Outside',
                  text: 'Nun, dark still water without end.',
                },
              ],
            },
            {
              type: 'entries',
              items: [
                {
                  name: 'Nut, the sky',
                  text: 'Arched over the world, fingertips in the west and toes in the east, covered in stars.',
                  source:
                    'Greenfield Papyrus, British Museum EA10554,87; Graur, Journal of Astronomical History and Heritage, 2024',
                },
                {
                  name: 'Shu, the air',
                  text: 'Stands with arms raised to keep sky and ground apart.',
                  source: 'Greenfield Papyrus, British Museum EA10554,87',
                },
                {
                  name: 'Geb, the earth',
                  text: 'Lies below, green with growing things. Filling a gap: Drawn as a hill in the shape of a resting man.',
                  source: 'Greenfield Papyrus, British Museum EA10554,87',
                },
                {
                  name: 'The Nile and Egypt',
                  text: 'The Black Land, a green strip through desert.',
                  source: 'Graur, Journal of Astronomical History and Heritage, 2024',
                },
                {
                  name: 'The sun boat',
                  text: 'Carries Re over the waters of the sky by day.',
                  source: 'Graur, Journal of Astronomical History and Heritage, 2024',
                },
                {
                  name: 'The Duat',
                  text: 'The night road of the sun, here inside Nut. Filling a gap: Other Egyptian texts put the Duat under the earth.',
                  source: 'Graur, Journal of Astronomical History and Heritage, 2024',
                },
                {
                  name: 'Nun, the waters',
                  text: 'What was there before the world, and still surrounds it.',
                  source: 'Graur, Journal of Astronomical History and Heritage, 2024',
                },
              ],
            },
            {
              type: 'source-quote',
              text: 'The drawing shows star-covered Nut arched over Geb, with Shu holding her up from below.',
              source: 'Greenfield Papyrus, British Museum EA10554,87. About 950 to 930 BC',
            },
            {
              type: 'source-quote',
              text: '“Nut swallows the Sun as it sets and gives birth to it as it rises. This happens every day, so Nut must always be oriented the same way in the sky, with her head to the west…”',
              source:
                'Graur, Journal of Astronomical History and Heritage, 2024. Modern study of the Pyramid Texts, Coffin Texts and Book of Nut',
            },
            {
              type: 'source-quote',
              text: '“In Egyptian cosmology, the world, which consisted of Egypt and its immediate neighbors, was surrounded by infinite, inert waters (the abyss, Nun).”',
              source:
                'Graur, Journal of Astronomical History and Heritage, 2024. Modern study of the Egyptian texts',
            },
          ],
        },
        {
          type: 'group',
          title: 'Cosmas: About AD 547',
          blocks: [
            'An Egyptian monk and former merchant who read the Tabernacle as a scale model of the universe. His view never became standard church teaching.',
            {
              type: 'entries',
              items: [
                {
                  name: 'Day',
                  text: 'The sun crosses the south side of the sky.',
                },
                {
                  name: 'Night',
                  text: 'It passes behind a huge cone-shaped mountain in the north, whose shadow is night.',
                },
                {
                  name: 'Seasons',
                  text: 'The sun goes behind the mountain lower or higher, so nights run long or short.',
                },
                {
                  name: 'Shape',
                  text: 'An oblong floor, twice as long as it is wide, like the table in the Tabernacle.',
                },
                {
                  name: 'Two stories',
                  text: 'People below the firmament. The kingdom of heaven above it.',
                },
              ],
            },
            {
              type: 'entries',
              items: [
                {
                  name: 'The oblong earth',
                  text: 'Twice as long from east to west as from north to south.',
                  source: 'Christian Topography, book 2',
                },
                {
                  name: 'The four gulfs',
                  text: 'Seas that cut into the land from the ocean. Filling a gap: Their outlines are simplified.',
                  source: 'Christian Topography, book 2',
                },
                {
                  name: 'The ocean',
                  text: 'Goes all the way around and cannot be sailed.',
                  source: 'Christian Topography, book 2',
                },
                {
                  name: 'The earth beyond the ocean',
                  text: 'Where people lived before the Flood, with Paradise in the east.',
                  source: 'Christian Topography, book 2',
                },
                {
                  name: 'Paradise',
                  text: 'On the far eastern land.',
                  source: 'Christian Topography, book 2',
                },
                {
                  name: 'The northern mountain',
                  text: 'The sun circles it. Its shadow is night.',
                  source: 'Montfaucon’s note, in McCrindle’s edition',
                },
                {
                  name: 'The firmament',
                  text: 'A flat ceiling between two stories.',
                  source: 'Christian Topography, book 2; Genesis 1:6-8',
                },
                {
                  name: 'The vault of heaven',
                  text: 'Walls and a rounded roof joined to the ends of the earth.',
                  source: 'Christian Topography, book 2; Isaiah 40:22',
                },
                {
                  name: 'The upper story',
                  text: 'Christ entered it first and opened the way. Filling a gap: Shown as light.',
                  source: 'Christian Topography, book 2',
                },
                {
                  name: 'The sun',
                  text: 'Smaller than the earth, moved by angels under the firmament.',
                  source: 'Montfaucon’s note, in McCrindle’s edition; Ecclesiastes 1:5',
                },
                {
                  name: 'The stars',
                  text: 'Move in the lower story, under the ceiling.',
                  source: 'Christian Topography, book 2',
                },
              ],
            },
            {
              type: 'source-quote',
              text: '“The Deity accordingly having founded the earth, which is oblong, upon its own stability, bound together the extremities of the heaven with the extremities of the earth… while on high he formed it into a most lofty vault overspanning the length of the earth…”',
              source:
                'Christian Topography, book 2. About AD 547; Cosmas, Christian Topography, book 2, tr. J. W. McCrindle, 1897',
            },
            {
              type: 'source-quote',
              text: '“…in this our part of the earth there are four gulfs which penetrate into it from the ocean…”',
              source:
                'Christian Topography, book 2. About AD 547; Cosmas, Christian Topography, book 2, tr. J. W. McCrindle, 1897',
            },
            'He names the Roman gulf (Mediterranean), the Arabian, the Persian, and the Caspian.',
            {
              type: 'source-quote',
              text: '“…we are taught that the earth is surrounded by the ocean, and further that beyond the ocean there is another earth by which the ocean is surrounded.”',
              source:
                'Christian Topography, book 2. About AD 547; Cosmas, Christian Topography, book 2, tr. J. W. McCrindle, 1897',
            },
            {
              type: 'source-quote',
              text: '“Cosmas thought that in the northern parts of the earth there existed a very lofty mountain of a conical shape which the sun always went round; and that night was produced in this earth by the shadow of the mountain…”',
              source:
                'Montfaucon’s note, in McCrindle’s edition. Editor’s note printed with book 2, 1897 edition',
            },
            {
              type: 'source-quote',
              text: '“like an intermediate roof”',
              source:
                'Christian Topography, book 2. About AD 547; Cosmas, Christian Topography, book 2, tr. J. W. McCrindle, 1897',
            },
            'Cosmas says the firmament divides the one great house into two, an upper and a lower story.',
            {
              type: 'source-quote',
              text: '“like an oblong vaulted vapour-bath”',
              source:
                'Christian Topography, book 2. About AD 547; Cosmas, Christian Topography, book 2, tr. J. W. McCrindle, 1897',
            },
            {
              type: 'source-quote',
              text: '“…when again he afterwards ascended heavenward in a chariot of cloud, borne up like a conqueror who celebrates his triumph; then did he enter within the firmament, and was the first of all who opened up for us a new and living way.”',
              source:
                'Christian Topography, book 2. About AD 547; Cosmas, Christian Topography, book 2, tr. J. W. McCrindle, 1897',
            },
          ],
        },
        {
          type: 'group',
          title: 'Gleason 1892: With Samuel Rowbotham’s writings, 1865 to 1881',
          blocks: [
            'The modern flat earth: north pole in the middle, ice around the rim. Rowbotham wrote it, Gleason’s 1892 map drew it.',
            {
              type: 'entries',
              items: [
                {
                  name: 'Day',
                  text: 'The sun circles above the disc once in 24 hours, lighting part of it like a lamp.',
                },
                {
                  name: 'Night',
                  text: 'You are in the dark when the sun is over the far side.',
                },
                {
                  name: 'Seasons',
                  text: 'The circle is small in June and wide in December.',
                },
                {
                  name: 'The edge',
                  text: 'A ring of ice holds the oceans in.',
                },
                {
                  name: 'Under it all',
                  text: 'Rowbotham says the “great deep”, extent unknown.',
                },
              ],
            },
            {
              type: 'entries',
              items: [
                {
                  name: 'The disc',
                  text: 'All the continents, spread around the north pole. Filling a gap: Drawn from modern coastline data in the same projection as Gleason’s map.',
                  source:
                    'Gleason’s New Standard Map of the World; Rowbotham, Zetetic Astronomy, 1865; Gleason’s US patent 497,917',
                },
                {
                  name: 'The southern ice',
                  text: 'Antarctica, stretched into a wall around the rim. Filling a gap: Height exaggerated.',
                  source: 'Rowbotham, Zetetic Astronomy, 1865',
                },
                {
                  name: 'The sun',
                  text: 'Close, small, and circling the pole. Filling a gap: Size and height are exaggerated to be visible.',
                  source: 'Rowbotham, Zetetic Astronomy, 1865; Rowbotham, Zetetic Astronomy, 1881',
                },
                {
                  name: 'The moon',
                  text: 'Lower than 1,000 miles, circling like the sun.',
                  source: 'Rowbotham, Zetetic Astronomy, 1881',
                },
                {
                  name: 'The stars',
                  text: 'Turn around the north pole star.',
                  source: 'Rowbotham, Zetetic Astronomy, 1881',
                },
                {
                  name: 'The sun’s two limits',
                  text: 'Inner circle: Tropic of Cancer in June. Outer: Tropic of Capricorn in December.',
                  source: 'Rowbotham, Zetetic Astronomy, 1865',
                },
                {
                  name: 'The great deep',
                  text: 'Water under and around the earth.',
                  source: 'Rowbotham, Zetetic Astronomy, 1865',
                },
                {
                  name: 'Test: Sydney to Santiago',
                  text: 'Airlines fly this nonstop, about 11,340 km. On this disc the straight line is about 25,680 km.',
                  source: 'Gleason’s US patent 497,917',
                },
              ],
            },
            {
              type: 'source-quote',
              text: 'The map this disc follows: north pole in the middle, 24 meridians straightened into spokes, the south spread around the rim.',
              source:
                'Gleason’s New Standard Map of the World. Alexander Gleason, Buffalo, New York, 1892; Boston Public Library',
            },
            {
              type: 'source-quote',
              text: '“there is ONE CENTRE--THE NORTH, and ONE CIRCUMFERENCE--THE SOUTH”',
              source: 'Rowbotham, Zetetic Astronomy, 1865. Samuel Rowbotham, writing as “Parallax”',
            },
            {
              type: 'source-quote',
              text: '“The extorsion of the map from that of a globe consists, mainly in the straightening out of the meridian lines allowing each to retain their original value from Greenwich, the equator to the two poles.”',
              source:
                'Gleason’s US patent 497,917. Granted 23 May 1893. “Extorsion” is his word: he is saying the map was stretched from a globe',
            },
            {
              type: 'source-quote',
              text: '“the south is an immense ring, or glacial boundary”',
              source: 'Rowbotham, Zetetic Astronomy, 1865. Samuel Rowbotham, writing as “Parallax”',
            },
            {
              type: 'source-quote',
              text: '“there is no practical evidence as to the extent of the southern ice and the “great deep.” Who shall say whether the depth and extent of the “mighty waters” have a limit…”',
              source: 'Rowbotham, Zetetic Astronomy, 1865. Samuel Rowbotham, writing as “Parallax”',
            },
            {
              type: 'source-quote',
              text: '“THE SUN MOVES IN A CIRCLE OVER THE EARTH, CONCENTRIC WITH THE NORTH POLE”',
              source: 'Rowbotham, Zetetic Astronomy, 1865. Samuel Rowbotham, writing as “Parallax”',
            },
            {
              type: 'source-quote',
              text: '“…the Sun’s path is nearest the north pole in summer, and farthest away from it in winter.”',
              source: 'Rowbotham, Zetetic Astronomy, 1865. Samuel Rowbotham, writing as “Parallax”',
            },
            {
              type: 'source-quote',
              text: '“contained within a vertical distance of 1000 statute miles”',
              source: 'Rowbotham, Zetetic Astronomy, 1881. 3rd edition, chapter 5',
            },
            'He put the sun’s lower edge at “considerably less than 700 statute miles above the earth”, with the moon, stars and planets all under 1,000 miles.',
            {
              type: 'source-quote',
              text: '“E E represents the Earth; W W the “great deep,” or the waters which surround the land; N the northern centre; and S S sections of the southern ice.”',
              source:
                'Rowbotham, Zetetic Astronomy, 1865. Caption to figure 11, a cross-section of the flat earth',
            },
          ],
        },
        {
          type: 'group',
          title: 'Ferguson 1893: Hot Springs, South Dakota',
          blocks: [
            'A square earth with a round basin pressed into it, drawn to fit “the four corners of the earth”.',
            {
              type: 'entries',
              items: [
                {
                  name: 'Day',
                  text: 'A lamp-like sun swings around the pole on an arm.',
                },
                {
                  name: 'Night',
                  text: 'The hump of the north and the far side of the basin are dark.',
                },
                {
                  name: 'Ships',
                  text: 'They sink from view because the sea floor curves, the other way round from a globe.',
                },
                {
                  name: 'The edge',
                  text: 'An ice wall on the rim of the basin.',
                },
                {
                  name: 'Corners',
                  text: 'An angel on each one.',
                },
              ],
            },
            {
              type: 'entries',
              items: [
                {
                  name: 'The dimpled basin',
                  text: 'Like a ring donut pressed into wet plaster. Filling a gap: Continents are laid out as on Gleason’s map. The depth of the dimple is estimated.',
                  source:
                    'Library of Congress record, G3201.A67 1893 .F4; Ferguson, Map of the Square and Stationary Earth',
                },
                {
                  name: 'The square slab',
                  text: 'Square, so that it has real corners.',
                  source: 'Ferguson, Map of the Square and Stationary Earth; Isaiah 11:12',
                },
                {
                  name: 'The four angels',
                  text: 'One at each corner of the sheet.',
                  source: 'Descriptions of the 1893 sheet; Revelation 7:1',
                },
                {
                  name: 'The ice wall',
                  text: 'The Antarctic rim.',
                  source: 'Library of Congress record, G3201.A67 1893 .F4',
                },
                {
                  name: 'The sun on its arm',
                  text: 'Hung from the pole like a lamp.',
                  source:
                    'South Dakota Magazine, on Ferguson; Library of Congress record, G3201.A67 1893 .F4',
                },
                {
                  name: 'The moon on its arm',
                  text: 'Drawn with a face on the original.',
                  source: 'Library of Congress record, G3201.A67 1893 .F4',
                },
                {
                  name: 'The mocking globe',
                  text: 'A small spinning globe with two men holding on. Filling a gap: On the map this is a side cartoon.',
                  source: 'Ferguson, Map of the Square and Stationary Earth',
                },
              ],
            },
            {
              type: 'source-quote',
              text: 'A square slab with a round, dimpled basin pressed into it. The north pole rises in the middle, an ice wall rims the basin, and the sun and moon hang from arms rising at the pole.',
              source:
                'Library of Congress record, G3201.A67 1893 .F4. 1893, gift of Don Homuth, 2011',
            },
            {
              type: 'source-quote',
              text: '“Four Hundred Passages in the Bible that Condemn the Globe Theory…”',
              source:
                'Ferguson, Map of the Square and Stationary Earth. Orlando Ferguson, Hot Springs, South Dakota, 1893; Library of Congress',
            },
            {
              type: 'source-quote',
              text: '“Four Angels standing on the Four Corners of the Earth”',
              source: 'Descriptions of the 1893 sheet. Ferguson’s caption beside each angel',
            },
            {
              type: 'source-quote',
              text: 'He said the sun was 30 miles across and 3,000 miles from earth, and that air pressure, not gravity, held people down.',
              source: 'South Dakota Magazine, on Ferguson. “Hot Springs’ Square Thinker”, 2011',
            },
            {
              type: 'source-quote',
              text: '“These men are flying on the globe at the rate of 65,000 miles per hour around the sun…”',
              source:
                'Ferguson, Map of the Square and Stationary Earth. His caption beside two men clinging to a spinning globe',
            },
          ],
        },
      ],
    },
    {
      kind: 'history',
      heading: 'Books outside the canon',
      blocks: [
        'These are not Scripture in the Protestant canon. They show how Jewish and early Christian writers pictured the sky, often in more detail than the Bible gives.',
        {
          type: 'group',
          title: '1 Enoch',
          blocks: [
            {
              type: 'source-quote',
              text: '“And I saw the corner-stone of the earth: I saw the four winds which bear [the earth and] the firmament of the heaven.”',
              source: '1 Enoch 18:2. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And I saw how the winds stretch out the vaults of heaven, and have their station between heaven and earth: these are the pillars of the heaven.”',
              source: '1 Enoch 18:3. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And to the east of those beasts I saw the ends of the earth whereon the heaven rests, and the portals of the heaven open.”',
              source: '1 Enoch 33:2. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And here I saw three portals of heaven open in the heaven: through each of them proceed north winds…”',
              source: '1 Enoch 34:2. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And I saw six portals in which the sun rises, and six portals in which the sun sets and the moon rises and sets in these portals… also many windows to the right and left of these portals.”',
              source: '1 Enoch 72:3. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“The chariot on which he ascends, the wind drives, and the sun goes down from the heaven and returns through the north in order to reach the east, and is so guided that he comes to the appropriate portal and shines in the face of the heaven.”',
              source: '1 Enoch 72:5. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And through it the earth was founded upon the water, And from the secret recesses of the mountains come beautiful waters, From the creation of the world and unto eternity.”',
              source: '1 Enoch 69:17. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And there I saw closed chambers out of which the winds are divided, the chamber of the hail and winds, the chamber of the mist, and of the clouds, and the cloud thereof hovers over the earth from the beginning of the world.”',
              source: '1 Enoch 41:4. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And they took me to the living waters, and to the fire of the west, which receives every setting of the sun.”',
              source: '1 Enoch 17:4. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“And I came to a river of fire in which the fire flows like water and discharges itself into the great sea towards the west.”',
              source: '1 Enoch 17:5. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“This place is the end of heaven and earth: this has become a prison for the stars and the host of heaven.”',
              source: '1 Enoch 18:14. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“These hollow places have been created for this very purpose, that the spirits of the souls of the dead should assemble therein…”',
              source: '1 Enoch 22:3. About 300 to 100 BC; 1 Enoch, tr. R. H. Charles, 1917',
            },
            {
              type: 'source-quote',
              text: '“…they placed me on the first heaven and showed me a very great Sea, greater than the earthly sea.”',
              source: '2 Enoch 3. Often dated to the 1st century AD; tr. Forbes and Charles, 1913',
            },
            {
              type: 'source-quote',
              text: '“…its course goes under the earth with the light of its rays incessantly.”',
              source:
                '2 Enoch, on the sun. Often dated to the 1st century AD; tr. Forbes and Charles, 1913',
            },
          ],
        },
        {
          type: 'group',
          title: '2 Enoch, 3 Baruch, Testament of Levi, Jubilees and 2 Esdras',
          blocks: [
            {
              type: 'source-quote',
              text: '“…where the firmament has been set fast, and where there was a river which no one can cross…”',
              source: '3 Baruch 2. About 1st to 3rd century AD; tr. R. H. Charles, 1913',
            },
            {
              type: 'source-quote',
              text: '“…a man, wearing a crown of fire… drawn by forty angels. And behold a bird circling before the sun…”',
              source: '3 Baruch 6. About 1st to 3rd century AD; tr. R. H. Charles, 1913',
            },
            {
              type: 'source-quote',
              text: '“And I entered from the first heaven, and I saw there a great sea hanging.”',
              source:
                'Testament of Levi 2. About 2nd century BC, with later edits; tr. R. H. Charles',
            },
            {
              type: 'source-quote',
              text: '“And in the highest of all dwelleth the Great Glory, far above all holiness.”',
              source:
                'Testament of Levi 3. About 2nd century BC, with later edits; tr. R. H. Charles',
            },
            {
              type: 'source-quote',
              text: '“And on the second day He created the firmament in the midst of the waters, and the waters were divided on that day--half of them went up above and half of them went down below the firmament (that was) in the midst over the face of the whole earth.”',
              source: 'Jubilees 2:4. 2nd century BC; tr. R. H. Charles',
            },
            {
              type: 'source-quote',
              text: '“Upon the second day thou madest the spirit of the firmament, and commandedst it to part asunder, and to make a division betwixt the waters, that the one part might go up, and the other remain beneath. Upon the third day thou didst command that the waters should be gathered in the seventh part of the earth: six parts hast thou dried up, and kept them…”',
              source: '2 Esdras 6:41-42. Late 1st century AD; King James Version Apocrypha',
            },
          ],
        },
      ],
    },
    {
      kind: 'history',
      heading: 'Ancient civilizations and the history of the maps',
      blocks: [
        {
          type: 'image',
          src: '/studies/flat-earth/maps/ferguson-1893.jpg',
          alt: 'Ferguson’s 1893 map: a square earth with a round basin, an ice wall, the sun and moon on arms, and an angel at each corner',
          caption:
            'Orlando Ferguson, Map of the Square and Stationary Earth, 1893. Library of Congress, Geography and Map Division.',
        },
        {
          type: 'image',
          src: '/studies/flat-earth/maps/gleason-1892.jpg',
          alt: 'Gleason’s 1892 map: a round world map with the north pole at the center',
          caption:
            'Alexander Gleason, New Standard Map of the World, 1892. Leventhal Map & Education Center, Boston Public Library. No known copyright restrictions.',
        },
        {
          type: 'group',
          title: 'Timeline, from Egypt to 1893',
          blocks: [
            {
              type: 'entries',
              items: [
                {
                  name: 'Egypt, about 2400–900 BC',
                  text: 'Sky goddess Nut arched over earth god Geb, held up by Shu, with dark water all around.',
                  source:
                    'Pyramid Texts; Greenfield Papyrus, British Museum EA10554,87. Primary source survives.',
                },
                {
                  name: 'Enuma Elish, before 1000 BC',
                  text: 'Marduk splits the sea monster Tiamat and roofs the heavens with half of her.',
                  source: 'Babylonian tablets, tr. L. W. King, 1902. Primary source survives.',
                },
                {
                  name: 'Homer and Hesiod, about 700 BC',
                  text: '“the earth is a flat circular disc; round this disc runs the river Oceanus, encircling the earth and flowing back into itself.”',
                  source: 'T. L. Heath, summarizing the poems, 1920. Texts survive, no map.',
                },
                {
                  name: 'Babylonian Map of the World, about 700–500 BC',
                  text: 'The oldest known map of the world. A disc of land, the Bitter River, and triangle regions outside it.',
                  source: 'Clay tablet, 12 × 8 cm, British Museum 92687. Original map survives.',
                },
                {
                  name: 'Anaximander, about 550 BC',
                  text: 'Earth as a drum floating free, one-third as deep as it is wide. Hecataeus later improved his map.',
                  source: 'Reported by later Greek writers; Heath, 1920. Known second-hand.',
                },
                {
                  name: 'China, the gaitian sky, about 100 BC',
                  text: '“heaven resembles a covering rain-hat, while earth is patterned on an inverted pan”. The sun circles the pole and swings closer in summer.',
                  source: 'Zhoubi suanjing, tr. C. Cullen, 1996. Text survives.',
                },
                {
                  name: 'Jewish books outside the canon, about 300 BC – AD 100',
                  text: '1 Enoch’s gates, 2 Enoch’s seven heavens, 3 Baruch’s five.',
                  source: 'Tr. R. H. Charles and others, 1913–1917. Texts survive.',
                },
                {
                  name: 'India, Mount Meru, about AD 300–500',
                  text: '“The height of Meru is eighty-four thousand Yojanas”. Seven ring continents and seven ring seas around it. Later Indian astronomers taught a round earth.',
                  source: 'Vishnu Purana, tr. H. H. Wilson, 1840. Text survives.',
                },
                {
                  name: 'Cosmas Indicopleustes, about AD 547',
                  text: 'An oblong world inside a box-shaped, vaulted heaven, copied from the Tabernacle.',
                  source:
                    'Christian Topography, tr. J. W. McCrindle, 1897. Text and drawings survive in copies.',
                },
                {
                  name: 'Norse sagas, about AD 1220',
                  text: '“She is ring-shaped without, and round about her without lieth the deep sea”. Four dwarfs hold up a sky made from a giant’s skull.',
                  source: 'Gylfaginning, tr. A. G. Brodeur, 1916. Text survives.',
                },
                {
                  name: 'T-O maps and the Hereford map, AD 600–1300',
                  text: 'Asia, Europe and Africa in a circle, with Jerusalem in the middle at Hereford. These are not flat earth evidence: Bede (725) and Sacrobosco (about 1230) taught a round earth, and the maps show the known lands.',
                  source: 'J. B. Russell, Inventing the Flat Earth, 1991. Often misused as proof.',
                },
                {
                  name: 'Samuel Rowbotham, 1865–1881',
                  text: '“Parallax” starts the modern movement with Zetetic Astronomy: north center, southern ice ring, sun under 700 miles up.',
                  source: 'Zetetic Astronomy, 1865 and 1881. Modern claim.',
                },
                {
                  name: 'Gleason’s New Standard Map, 1892',
                  text: 'The map most flat earth models still use. His own patent says it was stretched from a globe.',
                  source:
                    'Buffalo, New York; Boston Public Library; US patent 497,917. Real map, no known copyright.',
                },
                {
                  name: 'Ferguson’s Square and Stationary Earth, 1893',
                  text: 'A square slab, a dimpled basin, and four angels.',
                  source: 'Library of Congress, G3201.A67 1893 .F4. Real map, free to reuse.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      kind: 'evidence',
      heading: 'What the flat model can’t explain',
      blocks: [
        {
          type: 'entries',
          items: [
            {
              name: 'Southern flights',
              text: 'Sydney to Santiago is flown nonstop in about 12 to 13 hours. That is 11,340 km on a globe and 25,680 km on the flat disc, so on the disc a plane would have to go more than twice as far in the same time.',
            },
            {
              name: 'The 24-hour southern sun',
              text: 'In December 2024 The Final Experiment took flat earth and globe speakers to Antarctica. The sun stayed up all day and night, and the flat earthers there agreed it did. A sun circling the north cannot do that.',
            },
            {
              name: 'A second pole of stars',
              text: 'Chile, South Africa and Australia all look south and see stars turn around the same point. A disc has only one center.',
            },
            {
              name: 'Lunar eclipses',
              text: 'The shadow that crosses the moon is always round, at any hour and from any angle. Only a ball always casts a round shadow.',
            },
            {
              name: 'Sunsets',
              text: 'A sun circling overhead would shrink and never touch the horizon. The real one keeps its size and sinks below it.',
            },
            {
              name: 'The map itself',
              text: 'Gleason’s patent calls his map an “extorsion… from that of a globe”. The flat map was made by stretching a round one.',
            },
          ],
        },
      ],
    },
    {
      kind: 'view',
      heading: 'Where I land',
      blocks: [],
    },
  ],
  downloads: [
    {
      label: 'Full study',
      file: '/studies/flat-earth/flat-earth.pdf',
      detail: 'PDF',
    },
  ],
  sources: [
    {
      name: 'Bible Gateway, New King James Version',
      url: 'https://www.biblegateway.com/versions/New-King-James-Version-NKJV-Bible/',
    },
    {
      name: '1 Enoch, tr. R. H. Charles',
      url: 'https://sacred-texts.com/bib/boe/index.htm',
    },
    {
      name: '2 Enoch and 3 Baruch, Charles collection',
      url: 'https://tianmu.org/good-work-library/judean/pseudepigrapha-charles/2-enoch',
    },
    {
      name: 'Babylonian Map of the World, British Museum',
      url: 'https://www.britishmuseum.org/collection/object/W_1882-0714-509',
    },
    {
      name: 'Enuma Elish, tr. L. W. King',
      url: 'https://sacred-texts.com/book/ane-enuma/enuma-elish',
    },
    {
      name: 'Nut in Egyptian texts, O. Graur, 2024',
      url: 'https://doi.org/10.3724/sp.j.1440-2807.2024.01.02',
    },
    {
      name: 'Greek Astronomy, T. L. Heath (Project Gutenberg)',
      url: 'https://www.gutenberg.org/ebooks/58498',
    },
    {
      name: 'Vishnu Purana, tr. H. H. Wilson',
      url: 'https://sacred-texts.com/hin/vp/vp066.htm',
    },
    {
      name: 'Cosmas, Christian Topography, book 2',
      url: 'https://tertullian.org/fathers/cosmas_02_book2.htm',
    },
    {
      name: 'Rowbotham, Zetetic Astronomy, 1865',
      url: 'https://www.gutenberg.org/ebooks/69892',
    },
    {
      name: 'Rowbotham, Zetetic Astronomy, 1881',
      url: 'https://sacred-texts.com/earth/za/za22.htm',
    },
    {
      name: 'Gleason’s patent 497,917',
      url: 'https://patents.google.com/patent/US497917A/en',
    },
    {
      name: 'Ferguson’s map, Library of Congress',
      url: 'https://www.loc.gov/item/2011594831/',
    },
    {
      name: 'Orlando Ferguson, South Dakota Magazine',
      url: 'https://southdakotamagazine.com/2011/07/13/square-thinker',
    },
    {
      name: 'The Final Experiment, Wikipedia',
      url: 'https://en.wikipedia.org/wiki/The_Final_Experiment_(expedition)',
    },
    {
      name: 'Gleason’s map, Digital Commonwealth',
      url: 'https://ark.digitalcommonwealth.org/ark:/50959/7h149v85z',
    },
    'Coastlines in the 3D model: Natural Earth, public domain.',
    'Flat map distances: a straight line on a north-pole azimuthal equidistant disc, 111.2 km per degree.',
    'The notes on southern stars, eclipses and sunsets are standard astronomy.',
  ],
};

export default study;
