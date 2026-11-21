// Hand-written pages built by build_pages.mjs: /about/, /contact/, /guides/ and one page per guide.
// Plain HTML fragments that go inside <main>. Keep the writing original (no copied text) and never use the em dash.
// To add a guide: add an entry to GUIDES. Its slug becomes /guides/<slug>/ and it joins the sitemap on the next build.

export const CONTACT_EMAIL = "zendzdev@gmail.com";
export const FACEBOOK = "https://www.facebook.com/filradio.xyz";
export const CREATOR_URL = "https://www.renienamocot.com/";
export const LAUNCHED = "November 2026";

// n = live numbers from the build: { stations, fm, am, online, cities, games }
export const about = (n) => `
<h1>About FilRadio</h1>
<p class="lead">FilRadio is a free website for listening to Philippine radio. Every station sits on a 3D map of the
Philippines at the place it broadcasts from, so you can tap Iloilo, Davao or Baguio and hear what is on the air there
right now. There is nothing to install and no account to make.</p>

<h2>Why we made it</h2>
<p>Millions of Filipinos live and work abroad, and many of them miss the sound of home: the morning news on AM, the
love songs on FM, the call-in shows, the pabati. Most Philippine stations do stream online, but their streams are
spread across hundreds of separate websites and apps, many of which break, change address or only work on one kind of
phone. FilRadio puts them in one place and checks them so they keep working.</p>
<p>It is also for listeners inside the Philippines who want to hear a province other than their own, or who simply no
longer own a radio.</p>

<h2>What is on FilRadio</h2>
<ul>
<li><b>${n.stations.toLocaleString("en")} stations you can play</b>: ${n.fm} FM, ${n.am} AM and ${n.online} online-only stations, from Luzon to the Visayas and Mindanao.</li>
<li><b>A map, not a list.</b> Stations are grouped by city and province (${n.cities} places with more than one station) so you can explore by region.</li>
<li><b>Listener chat</b>, moderated, where Filipinos from around the world say hi and send greetings while they listen.</li>
<li><b>${n.games} free Filipino mini games</b>, like Tumbang Preso, Sungka and Tinikling, to play while the radio plays.</li>
<li><b>A free widget</b> that lets shops, blogs and community sites add a Philippine radio player with one line of code.</li>
</ul>

<h2>How we keep the station list accurate</h2>
<p>Radio streams go offline, move to new servers and change formats all the time. FilRadio regularly runs an automatic
check on every stream and marks the ones that stop answering, so you can filter the map to stations that are on air. The list
started from the open <a href="https://www.radio-browser.info/" rel="noopener" target="_blank">Radio Browser</a>
directory and has been extended and corrected by hand: we fix wrong frequencies and cities, merge duplicates, and add
stations that listeners ask for. Station owners can <a href="/add-station.html">send us their stream</a> and we add it
once it passes the check.</p>
<p>FilRadio does not host or rebroadcast any audio. When you press play, your browser connects straight to the
station's own stream, exactly as it would on the station's website. All programs, names and logos belong to their
stations.</p>

<h2>Who runs it</h2>
<p>FilRadio is an independent project, built and maintained by <a href="${CREATOR_URL}" rel="noopener" target="_blank">Zendz</a>,
a web developer, and online since ${LAUNCHED}. It is not part of any broadcaster or network. The site is paid for by
ads and by listeners who <a href="https://www.buymeacoffee.com/zendz" rel="noopener" target="_blank">buy us a coffee</a>.</p>

<h2>Get in touch</h2>
<p>Found a station that does not play, a wrong frequency, or a station we are missing? See the
<a href="/contact/">contact page</a>, or follow <a href="${FACEBOOK}" rel="noopener" target="_blank">FilRadio on Facebook</a>
for new stations and updates.</p>
<a class="play" href="/">Open the radio map</a>`;

export const contact = () => `
<h1>Contact FilRadio</h1>
<p class="lead">FilRadio is run by one person, so email is the best way to reach us. We usually reply within two or three days.</p>

<div class="card">
<h2 style="margin-top:0">Email</h2>
<p><a href="mailto:${CONTACT_EMAIL}?subject=FilRadio">${CONTACT_EMAIL}</a></p>
<h2>Facebook</h2>
<p><a href="${FACEBOOK}" rel="noopener" target="_blank">facebook.com/filradio.xyz</a>: send a message, or comment on a post.</p>
</div>

<h2>What to write to us about</h2>
<ul>
<li><b>A station will not play.</b> Tell us the station name and what happens (no sound, keeps loading, plays a different station). Streams change often and we fix them quickly once we know.</li>
<li><b>Wrong details.</b> A wrong frequency, city or logo. A link to the station's own page helps us check.</li>
<li><b>A missing station.</b> Use the <a href="/add-station.html">add your station form</a>. If you run the station, include the stream address if you have it.</li>
<li><b>Removing a station.</b> If you own a station and do not want it listed, email us from the station's address and we will take it down.</li>
<li><b>Chat or leaderboard names.</b> To report a chat message or have a leaderboard name removed, tell us the name and roughly when you saw it.</li>
<li><b>Advertising and partnerships.</b> Station promotion, sponsorships and the free <a href="/widget.html">website widget</a>.</li>
</ul>
<p class="muted">For how we handle data, see the <a href="/privacy.html">privacy policy</a>.</p>`;

// Each guide: slug, title (h1 and page title), desc (meta description), updated (YYYY-MM-DD), html (body after the h1).
export const GUIDES = [
  {
    slug: "listen-to-philippine-radio-abroad",
    title: "How to Listen to Philippine Radio Abroad",
    short: "For OFWs and Filipinos overseas: what you need, how much data it uses, and how to keep it playing.",
    desc: "A practical guide for OFWs and Filipinos overseas: how to listen to Philippine FM and AM radio from abroad, how much mobile data it uses, and how to fix streams that stop.",
    updated: "2026-11-21",
    html: `
<p class="lead">Philippine radio is easy to hear from anywhere in the world, as long as you have an internet connection.
You do not need a VPN, a paid app or a Philippine SIM. This guide covers what works, what it costs in data, and what
to do when a station stops playing.</p>

<h2>1. Open a station in your browser</h2>
<p>Open <a href="/">filradio.xyz</a> on your phone or computer, tap a pin on the map, and the station starts playing.
You can also search by name, frequency (for example <i>90.7</i>) or city. Almost every Philippine station that
streams online works this way, because they send the same audio to everyone regardless of country.</p>
<p>A small number of stations block listeners outside the Philippines, usually because of music licensing. If a
station plays for your family at home but not for you abroad, that is the likely reason, and no website can get
around it legally. Try another station from the same network or city instead.</p>

<h2>2. Install it like an app</h2>
<p>On Android, open the browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>. On iPhone, tap the
Share button in Safari and choose <b>Add to Home Screen</b>. FilRadio then opens full screen from its own icon, remembers
your favourite stations, and keeps playing when you switch to another app or lock the screen.</p>

<h2>3. How much data does radio use?</h2>
<p>Radio is much lighter than video. The amount depends on the stream quality the station chooses:</p>
<table>
<tr><th>Stream quality</th><th>Per hour</th><th>8 hours a day for 30 days</th></tr>
<tr><td>32 kbps (talk, AM)</td><td>about 14 MB</td><td>about 3.5 GB</td></tr>
<tr><td>64 kbps (most stations)</td><td>about 29 MB</td><td>about 7 GB</td></tr>
<tr><td>128 kbps (music, high quality)</td><td>about 58 MB</td><td>about 14 GB</td></tr>
</table>
<p>If you listen during a long shift on mobile data, an AM news or talk station is the cheapest choice. On Wi-Fi it
makes no difference.</p>

<h2>4. Mind the time difference</h2>
<p>The Philippines runs on Philippine Standard Time (UTC+8) all year, with no daylight saving. That is 4 hours ahead
of the UAE, 5 hours ahead of Saudi Arabia and Qatar, the same as Hong Kong and Singapore, 1 hour behind Japan
and Korea, and 12 to 16 hours ahead of North America depending on the season. Morning news shows in Manila
(roughly 5 to 9 AM there) fall in the late evening or night for listeners in the Middle East and the previous evening
in the United States.</p>
<p>Many provincial stations sign off late at night or switch to automated music. If a station is silent, check what
time it is in the Philippines before assuming the stream is broken.</p>

<h2>5. When a stream stops or keeps loading</h2>
<ul>
<li><b>Weak connection:</b> radio needs a steady connection more than a fast one. Moving closer to Wi-Fi often helps more than switching networks.</li>
<li><b>Battery saver:</b> some Android phones stop background audio to save power. Allow FilRadio (or your browser) to run in the background in your battery settings.</li>
<li><b>The station is down:</b> stations restart their servers, change stream addresses or go off air for maintenance. Try again later, or pick another station nearby on the map.</li>
<li><b>Still broken a day later:</b> <a href="/contact/">tell us</a>. We check every stream automatically, but a quick report gets it fixed sooner.</li>
</ul>

<h2>6. Keep in touch while you listen</h2>
<p>Listening alone abroad can feel lonely. The FilRadio chat lets you talk with other Filipinos listening from all over
the world, send a pabati, and see who else is tuned in to your home province.</p>
<a class="play" href="/">Find a station on the map</a>`,
  },
  {
    slug: "am-fm-online-radio-philippines",
    title: "AM, FM and Online Radio in the Philippines, Explained",
    short: "What each band is for, how call signs like DZ, DY and DX work, and the big networks you will hear.",
    desc: "How Philippine radio works: the difference between AM, FM and online stations, what call signs like DZRH, DYHP and DXDC mean, and the major radio networks.",
    updated: "2026-11-21",
    html: `
<p class="lead">If you browse the FilRadio map you will see three colours of pin: FM, AM and online. They are not just
different technologies. In the Philippines each band has its own character, and knowing the difference helps you find
the kind of radio you want.</p>

<h2>AM radio: news, public affairs and talk</h2>
<p>AM (amplitude modulation) stations broadcast between 531 and 1701 kHz. In the Philippines the AM frequencies are
spaced 9 kHz apart, which is why you see frequencies like 594, 666 and 882 rather than round numbers. AM signals travel
far, especially at night, which made AM the natural home of national news.</p>
<p>Today Philippine AM is dominated by news and commentary, live coverage of typhoons and elections, public service
programs where listeners call in with complaints, and drama and religious programming. Many of the country's best-known
broadcasters made their names on AM. If you want to know what is happening in a province, its AM station is usually
the place to start.</p>

<h2>FM radio: music and entertainment</h2>
<p>FM (frequency modulation) stations broadcast between 88 and 108 MHz. FM sounds clearer than AM but covers a smaller
area, so most FM stations serve one city and its surroundings. That is why the same brand, for example a network's
"Love Radio" or "Easy Rock", appears in many cities on the map, each as its own local station.</p>
<p>FM is where you find music: OPM, love songs, current hits, classics and the masa format with lively hosts, jokes
and listener greetings. Some FM stations now carry news as well, and the line between the two bands has blurred, but
the general pattern holds.</p>

<h2>Online radio: no frequency at all</h2>
<p>Online-only stations stream on the internet without a broadcast licence or transmitter. They range from community
and church stations to student projects, regional music stations and stations run by Filipinos living abroad. On
FilRadio they are pinned to the place they say they serve, or to the Philippines as a whole when they do not say.</p>

<h2>Reading Philippine call signs</h2>
<p>Every licensed Philippine station has a call sign of four letters (sometimes three). The first two letters tell you
roughly where it is:</p>
<table>
<tr><th>Prefix</th><th>Region</th><th>Examples</th></tr>
<tr><td>DZ and DW</td><td>Luzon, including Metro Manila</td><td>DZRH, DWIZ</td></tr>
<tr><td>DY</td><td>Visayas</td><td>DYHP (Cebu), DYRI (Iloilo)</td></tr>
<tr><td>DX</td><td>Mindanao</td><td>DXDC (Davao)</td></tr>
</table>
<p>The remaining letters are chosen by the station and often hint at its name or owner. Call signs and frequencies
are assigned by the National Telecommunications Commission (NTC).</p>

<h2>The big networks</h2>
<p>Most Philippine stations belong to a network that runs stations in many cities and shares some programs between
them. A few you will see again and again on the map:</p>
<ul>
<li><b>Bombo Radyo</b> and <b>Radio Mindanao Network (RMN)</b>, with AM news stations across the Visayas and Mindanao.</li>
<li><b>Brigada News FM</b>, which brought a news format to FM in many provincial cities.</li>
<li><b>Manila Broadcasting Company (MBC)</b>, home of DZRH and of FM brands such as Love Radio, Yes FM and Easy Rock.</li>
<li><b>Radyo Pilipinas</b>, the government's Philippine Broadcasting Service.</li>
<li><b>Catholic radio</b>, such as the Radio Veritas and Catholic Media Network stations, found in many dioceses.</li>
</ul>
<p>Because network stations share a name, always check the city on the station card. "Love Radio Cebu" and "Love Radio
Manila" are separate stations with their own local hosts.</p>

<h2>Which should you pick?</h2>
<p>For news from a specific province, choose an AM station there. For music and a lighter mood, choose FM. For niche
music, religious programs or community radio, look at the online stations. On FilRadio you can filter the map by
band to see only one kind.</p>
<a class="play" href="/">Explore the radio map</a>`,
  },
  {
    slug: "station-not-playing",
    title: "Why Is a Radio Station Not Playing? Fixes That Work",
    short: "The common reasons a Philippine radio stream will not start, and what you can do about each one.",
    desc: "A Philippine radio station will not play or keeps buffering? The usual causes, from off-air hours and blocked streams to phone settings, and how to fix each one.",
    updated: "2026-11-21",
    html: `
<p class="lead">Internet radio fails in a handful of predictable ways. Here is how to tell which one you have hit,
and what to do about it. Most problems take less than a minute to fix.</p>

<h2>The station is silent, but "playing"</h2>
<p>The stream is connected but nothing comes out. Check, in order:</p>
<ul>
<li><b>Volume and output.</b> Your phone may be sending sound to a Bluetooth speaker or earphones that are no longer nearby.</li>
<li><b>Off-air hours.</b> Many provincial stations sign off overnight or stream silence during maintenance. Check the time in the Philippines (UTC+8).</li>
<li><b>Ad breaks and dead air.</b> A few seconds of silence between programs is normal. Wait half a minute before switching.</li>
</ul>

<h2>It keeps loading and never starts</h2>
<ul>
<li><b>The station's server is down.</b> This is the most common cause. Stations restart or move their streams without warning. Try again in an hour.</li>
<li><b>The stream moved.</b> If a station is down for more than a day, it has probably changed its stream address. FilRadio checks every stream regularly, but you can <a href="/contact/">report it</a> to speed things up.</li>
<li><b>Your network blocks streaming.</b> Some office, school and hotel Wi-Fi networks block audio streams. Try mobile data to confirm.</li>
</ul>

<h2>It plays for others but not for you</h2>
<p>If family in the Philippines can hear a station but you cannot from abroad, the station probably limits its stream
to Philippine listeners, usually for music licensing reasons. There is no legal way around this from our side. Look for
another station from the same city or network on the map; most are not restricted.</p>

<h2>It stops when the screen turns off</h2>
<ul>
<li><b>Android:</b> go to Settings, then Apps, find your browser (or FilRadio if you installed it), open Battery, and choose Unrestricted.</li>
<li><b>iPhone:</b> install FilRadio to your home screen from Safari (Share, then Add to Home Screen). Playback from the home screen app continues with the screen locked. Low Power Mode can still pause it on some versions.</li>
</ul>

<h2>It cuts out every few minutes</h2>
<p>That points to an unsteady connection rather than a broken station. On mobile data, a lower quality AM or talk
station holds up better than a high quality music stream. On Wi-Fi, moving closer to the router usually fixes it.</p>

<h2>The wrong station plays</h2>
<p>Some networks send the same stream to several of their stations, or carry a national program at certain hours, so
"Love Radio Davao" may play the Manila feed for part of the day. If a station always plays something that is clearly not
it, <a href="/contact/">let us know</a> and we will check the stream.</p>

<h2>Your station is missing</h2>
<p>We add stations every week. If yours is not on the map, <a href="/add-station.html">send it to us</a>. A link to the
station's website or Facebook page where the live stream plays is enough for us to find it.</p>
<a class="play" href="/">Back to the radio map</a>`,
  },
];
