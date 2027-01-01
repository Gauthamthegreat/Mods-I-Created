/*
	SPACE EXPLORATION
	A NeverEnding Legacy add-on for the Magix mod (magix-fix version).
	From the first stargazers to satellites, the Moon, Mars and a ship that leaves for the stars.

	It only needs Magix. Load it AFTER magixUtils.js and magix.js, and after any farming mods:
		magixUtils.js
		magix.js
		(your other mods, optional)
		spaceExploration.js  (this file)

	Everything this mod adds has an id starting with astro_, so it cannot clash with other mods.

	NOTE FOR ANYONE EDITING THIS FILE: the game saves things by their order.
	Changing numbers, icons and text is safe. Adding, removing or reordering resources, units,
	unit modes, techs, traits or policies will scramble saves that already use the mod.
*/
(function () {
	//The icons are stored inside this file, so there is no image to host separately.
	var ICONS = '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';
	function iconSheet() {
		if (window.astroSheetUrl) return window.astroSheetUrl;//this file can run more than once per session
		var url = 'data:image/png;base64,' + ICONS;
		try {
			var raw = atob(ICONS), bytes = new Uint8Array(raw.length);
			for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
			url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
		} catch (e) { }
		window.astroSheetUrl = url;
		return url;
	}

	G.AddData({
		name: 'Space Exploration',
		author: 'Adele',
		desc: 'An add-on for Magix. Chart the night sky, build rockets, launch satellites, land on the Moon, settle Mars, mine asteroids and finally send an ark to the stars.',
		engineVersion: 1,
		manifest: 0,
		requires: ['MagixUtils'],
		sheets: { 'astroSheet': iconSheet() },
		func: function () {
			//Magix's second race (elves) uses different research resources, so this add-on stays out of its way.
			if (G.modsByName['Elves'] || !G.dict['physics'] || !G.dict['alcohol brewing']) return;

			var S = 'astroSheet';
			function ic(x, y) { return [x, y, S]; }
			function techIcon(x, y) { return [x, y, S, 0, 5, S]; }
			function amountOf(name) { return G.getRes(name).amount; }
			function freeOf(name) { var r = G.getRes(name); return Math.max(0, r.amount - (r.used || 0)); }

			/*=====================================================================================
			RESOURCES
			=======================================================================================*/
			G.resCategories['astro'] = {
				name: '<font color="#8fb8ff">Space</font>',
				base: [],
				side: [],
			};

			new G.Res({
				name: 'astro_star_charts',
				displayName: 'Star charts',
				desc: 'Careful drawings of the night sky. [astro_stargazer]s and [astro_observatory,Observatories] make them, and early space research needs them.',
				icon: ic(0, 0),
				category: 'astro',
				tick: function (me) { skyEvents(); },
			});
			new G.Res({
				name: 'astro_data',
				displayName: 'Space data',
				desc: 'Measurements brought back from space. Every successful launch earns some, and [astro_satellite]s send a little every day. Advanced space research needs a lot of it.',
				icon: ic(1, 0),
				category: 'astro',
			});
			new G.Res({
				name: 'astro_fuel',
				displayName: 'Rocket fuel',
				desc: 'Powerful and very flammable. Made in a [astro_workshop] and burned by every launch.',
				icon: ic(2, 0),
				category: 'astro',
			});
			new G.Res({
				name: 'astro_parts',
				displayName: 'Rocket parts',
				desc: 'Engines, valves and plating made in a [astro_workshop]. Used to build [astro_rocket]s and [astro_module]s.',
				icon: ic(3, 0),
				category: 'astro',
			});
			new G.Res({
				name: 'astro_rocket',
				displayName: 'Rocket',
				desc: 'A finished rocket, ready for an [astro_launch_pad]. Assembled in a [astro_workshop].',
				icon: ic(4, 0),
				category: 'astro',
			});
			new G.Res({
				name: 'astro_module',
				displayName: 'Habitat module',
				desc: 'A sealed room with its own air. Needed to build anything that people live in beyond the sky.',
				icon: ic(7, 0),
				category: 'astro',
			});
			new G.Res({
				name: 'astro_astronaut',
				displayName: 'Astronaut',
				desc: 'People trained at an [astro_academy] to live and work in space.//The number on the left is how many live in stations and settlements, while the number on the right is how many you have. The others are free to fly missions.',
				icon: ic(5, 0),
				partOf: 'population',
				category: 'astro',
				displayUsed: true,
				tick: function (me) {
					var n = Math.min(Math.floor(freeOf(me.name)), randomFloor(freeOf(me.name) * 0.0002));
					if (n > 0) { G.lose(me.name, n, 'retiring'); G.gain('elder', n, 'astronauts retiring'); }
				},
			});
			new G.Res({
				name: 'astro_satellite',
				displayName: 'Satellite',
				desc: 'Machines circling high above. Each one sends back [astro_data] every day. Beyond 40 of them, the extra ones are less useful.//They wear out after a while, and solar storms can destroy some, so keep launching.',
				icon: ic(6, 0),
				category: 'astro',
				tick: function (me) {
					if (me.amount <= 0) return;
					var useful = me.amount > 40 ? 40 + (me.amount - 40) * 0.25 : me.amount;
					G.gain('astro_data', randomFloor(useful * 0.06), 'satellites');
					G.lose(me.name, randomFloor(me.amount * 0.0006), 'burning up');
				},
			});
			new G.Res({
				name: 'astro_moon_rock',
				displayName: 'Moon rocks',
				desc: 'Gray, dusty and older than anything on the ground. Brought home by Moon missions and dug up in [astro_lunar_mine]s.',
				icon: ic(0, 1),
				category: 'astro',
			});
			new G.Res({
				name: 'astro_helium',
				displayName: 'Helium-3',
				desc: 'A rare gas trapped in Moon dust. It powers the long flight to Mars, and makes excellent [astro_fuel].',
				icon: ic(1, 1),
				category: 'astro',
			});
			new G.Res({
				name: 'astro_mars_sample',
				displayName: 'Mars samples',
				desc: 'Jars of red soil. Your scholars argue about whether something once lived in it.',
				icon: ic(2, 1),
				category: 'astro',
			});
			new G.Res({
				name: 'astro_star_metal',
				displayName: 'Star metal',
				desc: 'A light, glittering metal found only in asteroids. It makes the best [astro_parts], and the [astro_ark] cannot be built without it.',
				icon: ic(3, 1),
				category: 'astro',
			});
			var usedInfo = '//The number on the left is how much is in use, while the number on the right is how much you have.';
			new G.Res({
				name: 'astro_moon_land',
				displayName: 'Lunar land',
				desc: 'Parts of the Moon that have been mapped and marked with your flag. Moon missions claim more of it.' + usedInfo,
				icon: ic(4, 1),
				displayUsed: true,
				category: 'astro',
			});
			new G.Res({
				name: 'astro_mars_land',
				displayName: 'Martian land',
				desc: 'Parts of Mars that are safe to build on. Mars missions claim more of it, and [astro_terraformer]s slowly add to it.' + usedInfo,
				icon: ic(5, 1),
				displayUsed: true,
				category: 'astro',
			});
			new G.Res({
				name: 'astro_missions',
				displayName: 'Successful missions',
				desc: 'How many of your launches went well. Experience makes every future launch a little safer, up to +10%.',
				icon: ic(2, 5),
				category: 'astro',
			});

			/*=====================================================================================
			EVENTS IN THE SKY
			=======================================================================================*/
			//happiness that matters just as much to a small tribe as to a huge one
			function cheer(perPerson, why) { G.gain('happiness', amountOf('population') * perPerson, why); }
			function skyEvents() {
				if (!G.has('astro_stargazing')) return;
				var culture = G.has('eotm') ? 'culture II' : 'culture';
				var less = G.has('eotm') ? 0.05 : 1;
				if (Math.random() < 1 / 900) {
					var event = choose(['meteors', 'comet', 'eclipse']);
					if (event == 'meteors') {
						cheer(1, 'meteor shower');
						G.gain('astro_star_charts', 10, 'meteor shower');
						G.Message({ type: 'good', text: 'A meteor shower lights up the night. Your people are delighted, and your stargazers fill 10 new star charts.', icon: ic(5, 5) });
					} else if (event == 'comet') {
						G.gain(culture, randomFloor(10 * less), 'comet');
						G.gain('astro_star_charts', 15, 'comet');
						G.Message({ type: 'good', text: 'A bright comet hangs in the sky for weeks. It inspires songs, stories and 15 new star charts.', icon: ic(7, 3) });
					} else if (G.has('astro_calendar')) {
						cheer(1, 'eclipse festival');
						G.gain(culture, randomFloor(5 * less), 'eclipse festival');
						G.Message({ type: 'good', text: 'The Sun goes dark, exactly on the day your sky calendar said it would. Everyone gathers to watch.', icon: ic(5, 3) });
					} else {
						cheer(-1, 'eclipse');
						G.Message({ type: 'bad', text: 'The Sun goes dark in the middle of the day, and your people are frightened. A <b>Sky calendar</b> would have warned them.', icon: ic(5, 3) });
					}
				}
				var sats = amountOf('astro_satellite');
				if (sats >= 5 && Math.random() < 1 / 1800) {
					var lost = Math.ceil(sats * 0.15);
					G.lose('astro_satellite', lost, 'solar storm');
					G.gain('astro_data', 30, 'solar storm');
					G.Message({ type: 'bad', text: 'A solar storm destroys ' + B(lost) + ' of your satellites. At least the measurements are interesting.', icon: ic(6, 0) });
				}
			}

			/*=====================================================================================
			MISSIONS
			cost: what one launch uses up. gain: what a success brings back. crew: astronauts needed.
			chance: chance of success before bonuses.
			To change how hard or rewarding space is, these are the numbers to edit.
			=======================================================================================*/
			var MISSIONS = {
				'sounding': {
					name: 'Research rocket', icon: ic(3, 4), tech: 'astro_rocketry', chance: 0.7,
					cost: { 'astro_rocket': 1, 'astro_fuel': 20 }, gain: { 'astro_data': 15 },
					desc: 'Send instruments to the edge of the sky and back.',
					first: 'Your first rocket touches the edge of space! The roar is heard in every village.',
				},
				'satellite': {
					name: 'Satellite', icon: ic(6, 0), tech: 'astro_satellites', chance: 0.65,
					cost: { 'astro_rocket': 1, 'astro_fuel': 40, 'astro_parts': 4 }, gain: { 'astro_satellite': 1, 'astro_data': 10 },
					desc: 'Place a [astro_satellite] in orbit, where it sends back data every day.',
					first: 'Your first satellite is in orbit! At dusk, people point at the tiny moving star that they made themselves.',
				},
				'orbit': {
					name: 'Crewed flight', icon: ic(5, 0), tech: 'astro_crewed_flight', chance: 0.7, crew: 1,
					cost: { 'astro_rocket': 1, 'astro_fuel': 50 }, gain: { 'astro_data': 45 },
					desc: 'An [astro_astronaut] circles the world and runs experiments.',
					first: 'For the first time, one of your people has gone to space and come home. They say that it has no borders from up there.',
				},
				'moon': {
					name: 'Moon mission', icon: ic(5, 3), tech: 'astro_moon_landing', chance: 0.6, crew: 3,
					cost: { 'astro_rocket': 2, 'astro_fuel': 150 }, gain: { 'astro_data': 70, 'astro_moon_rock': 8, 'astro_moon_land': 10 },
					desc: 'Land on the Moon, collect rocks and claim more land there.',
					first: 'There are footprints on the Moon, and they belong to your people! Nobody sleeps tonight.',
				},
				'probe': {
					name: 'Deep space probe', icon: ic(4, 3), tech: 'astro_deep_space', chance: 0.65,
					cost: { 'astro_rocket': 1, 'astro_fuel': 90, 'astro_parts': 8 }, gain: { 'astro_data': 120 },
					desc: 'Send a robot past the outer planets. It never returns, but it sends back more data than anything else without a crew.',
					first: 'Your first probe passes the outer planets. Its pictures show rings, storms and moons made of ice.',
				},
				'asteroid': {
					name: 'Asteroid mining', icon: ic(3, 3), tech: 'astro_asteroid_mining', chance: 0.65,
					cost: { 'astro_rocket': 2, 'astro_fuel': 100 }, gain: { 'astro_star_metal': 12, 'platinum ore': 100, 'gold ore': 150, 'nickel ore': 150, 'astro_data': 30 },
					desc: 'Robots dig into a passing asteroid and bring home [astro_star_metal] and precious ores.',
					first: 'A capsule full of star metal lands safely. It glitters like nothing found on the ground.',
				},
				'mars': {
					name: 'Mars mission', icon: ic(6, 3), tech: 'astro_mars_voyage', chance: 0.55, crew: 4,
					cost: { 'astro_rocket': 4, 'astro_fuel': 250, 'astro_helium': 15 }, gain: { 'astro_data': 220, 'astro_mars_sample': 6, 'astro_mars_land': 10 },
					desc: 'A long voyage to the red planet. Claims land there and brings back samples.',
					first: 'After months of silence, a message arrives: your people are standing on Mars!',
				},
			};

			//hidden counters, so that the first success of each mission is only celebrated once
			for (var m in MISSIONS) new G.Res({ name: 'astro_done_' + m, displayName: MISSIONS[m].name + ' successes', hidden: true });

			function launchRules() { return G.checkPolicy('astro_launch_rules'); }
			function successChance(m) {
				var chance = m.chance;
				if (G.has('astro_motion')) chance += 0.03;
				if (G.has('astro_guidance')) chance += 0.08;
				if (G.getUnitAmount('astro_mission_control') > 0) chance += 0.08;
				chance += Math.min(0.1, amountOf('astro_missions') * 0.002);
				if (launchRules() == 'careful') chance += 0.08;
				if (launchRules() == 'daring') chance -= 0.12;
				return Math.max(0.05, Math.min(0.97, chance));
			}
			function rewardMult() {
				var mult = 1;
				if (launchRules() == 'daring') mult *= 1.4;
				if (G.has('astro_space_fever')) mult *= 1.1;
				return mult;
			}
			function costText(costs) {
				var parts = [];
				for (var i in costs) parts.push(B(costs[i]) + ' [' + i + ']');
				var last = parts.pop();
				return parts.length ? parts.join(', ') + ' and ' + last : last;
			}
			function missing(m) {
				var out = [];
				for (var i in m.cost) if (amountOf(i) < m.cost[i]) out.push(G.getRes(i).displayName);
				if (m.crew && freeOf('astro_astronaut') < m.crew) out.push('free astronauts');
				return out;
			}
			//These descriptions are worked out when you look at them, so the chance shown is always the real one.
			function missionText(m) {
				var text = m.desc + '//Each launch uses ' + costText(m.cost) + (m.crew ? ', and flies with ' + m.crew + ' [astro_astronaut]' + (m.crew > 1 ? 's' : '') : '') + './/Success brings ' + costText(m.gain) + '.';
				try {
					var lacking = missing(m);
					text += '//Chance of success: <b>' + Math.round(successChance(m) * 100) + '%</b>.//' + (lacking.length ? '<font color="#ff8a6a">Waiting for: ' + lacking.join(', ') + '.</font>' : '<font color="#8fe08f">Ready to launch.</font>');
				} catch (e) { }//the game also reads this before everything is loaded
				return text;
			}

			function launch(pads, id) {
				var m = MISSIONS[id];
				if (launchRules() == 'careful' && Math.floor(G.tick / 20) % 2) return;
				var active = Math.floor(pads.amount - pads.idle), wins = 0, fails = 0, died = 0;
				var wasFirst = amountOf('astro_done_' + id) < 1;
				for (var n = 0; n < active; n++) {
					if (missing(m).length) break;
					for (var i in m.cost) G.lose(i, m.cost[i], 'launches');
					if (G.has('astro_reusable')) {
						var back = 0;
						for (var r = 0; r < m.cost['astro_rocket']; r++) if (Math.random() < 0.4) back++;
						if (back) G.gain('astro_rocket', back, 'rockets landing');
					}
					if (Math.random() < successChance(m)) {
						wins++;
						for (var i in m.gain) G.gain(i, i == 'astro_satellite' ? m.gain[i] : randomFloor(m.gain[i] * rewardMult()), 'missions');
						G.gain('astro_missions', 1, 'missions');
						G.gain('astro_done_' + id, 1);
					} else {
						fails++;
						if (m.crew && Math.random() > (G.has('astro_life_support') ? 0.8 : 0.5)) {
							//the escape capsule did not work
							G.lose('astro_astronaut', m.crew, 'lost in space');
							G.getRes('died this year').amount += m.crew;
							died += m.crew;
							cheer(-0.5, 'mourning astronauts');
						}
					}
				}
				if (wins && wasFirst) {
					cheer(5, 'a historic mission');
					G.Message({ type: 'important tall', text: '<b>' + m.first + '</b>', icon: m.icon });
				} else if (wins) {
					if (m.crew) cheer(0.2, 'successful missions');
					G.Message({
						type: 'good', mergeId: 'astroWin_' + id, icon: m.icon, args: { n: wins },
						textFunc: function (args) { return m.name + ': ' + B(args.n) + ' successful launch' + (args.n == 1 ? '' : 'es') + '.'; },
					});
				}
				if (fails) G.Message({
					type: 'bad', mergeId: 'astroFail_' + id, icon: m.icon, args: { n: fails, died: died },
					textFunc: function (args) {
						return m.name + ': ' + B(args.n) + ' failed launch' + (args.n == 1 ? '' : 'es') + '.' +
							(args.died > 0 ? ' ' + B(args.died) + ' astronaut' + (args.died == 1 ? ' was' : 's were') + ' lost.' : (m.crew ? ' The crew escaped safely.' : ''));
					},
				});
			}

			/*=====================================================================================
			UNITS
			=======================================================================================*/
			G.unitCategories.push({ id: 'astro', name: '<font color="#8fb8ff">Space</font>' });

			new G.Unit({
				name: 'astro_stargazer',
				displayName: 'Stargazer',
				desc: '@draws [astro_star_charts]<>Awake when everyone else is asleep.',
				icon: ic(6, 1),
				cost: {},
				use: { 'worker': 1 },
				upkeep: { 'food': 0.2 },
				limitPer: { 'population': 20 },
				effects: [
					{ type: 'gather', what: { 'astro_star_charts': 0.12 } },
					{ type: 'gather', what: { 'happiness': 0.2 }, req: { 'astro_sky_stories': true } },
					{ type: 'mult', value: 1.25, req: { 'astro_calendar': true } },
					{ type: 'mult', value: 1.5, req: { 'astro_astronomy': true } },
				],
				req: { 'astro_stargazing': true },
				category: 'astro',
				priority: 5,
			});
			new G.Unit({
				name: 'astro_observatory',
				displayName: 'Observatory',
				desc: '@makes many [astro_star_charts]@gathers a little [insight]<>A great glass eye under a turning roof.',
				icon: ic(0, 2),
				cost: { 'basic building materials': 500, 'glass': 30 },
				use: { 'worker': 4, 'land': 2 },
				limitPer: { 'population': 200 },
				effects: [
					{ type: 'gather', what: { 'astro_star_charts': 2, 'insight': 0.2 } },
					{ type: 'gather', what: { 'astro_data': 0.1 }, req: { 'astro_deep_space': true } },
					{ type: 'mult', value: 1.5, req: { 'astro_motion': true } },
				],
				req: { 'astro_astronomy': true },
				category: 'astro',
				priority: 5,
			});
			new G.Unit({
				name: 'astro_workshop',
				displayName: 'Rocket workshop',
				desc: '@makes [astro_fuel], [astro_parts], [astro_rocket]s or [astro_module]s<>Choose what each workshop makes. You will want at least three: one for fuel, one for parts and one for rockets.',
				icon: ic(1, 2),
				cost: { 'basic building materials': 1000, 'strong metal ingot': 50 },
				use: { 'worker': 8, 'land': 3, 'metal tools': 8 },
				gizmos: true,
				modes: {
					'off': G.MODE_OFF,
					'fuel': { name: 'Rocket fuel', icon: ic(2, 0), desc: 'Make 10 [astro_fuel] from 6 [coal], 0.5 [alcohol pot]s and 4 [water].' },
					'oilfuel': { name: 'Rocket fuel from oil', icon: ic(2, 0), desc: 'Make 15 [astro_fuel] from 10 [oil].', req: { 'oil-digging': true } },
					'heliumfuel': { name: 'Rocket fuel from helium', icon: ic(1, 1), desc: 'Make 25 [astro_fuel] from 1 [astro_helium] and 10 [water].', req: { 'astro_lunar_settlement': true } },
					'parts': { name: 'Rocket parts', icon: ic(3, 0), desc: 'Make 4 [astro_parts] from 4 [strong metal ingot]s, 2 [soft metal ingot]s and 1 [glass].' },
					'starparts': { name: 'Parts from star metal', icon: ic(3, 1), desc: 'Make 12 [astro_parts] from 1 [astro_star_metal] and 4 [strong metal ingot]s.', req: { 'astro_asteroid_mining': true } },
					'rocket': { name: 'Rockets', icon: ic(4, 0), desc: 'Assemble 1 [astro_rocket] from 12 [astro_parts].' },
					'module': { name: 'Habitat modules', icon: ic(7, 0), desc: 'Build 1 [astro_module] from 5 [astro_parts], 10 [glass] and 10 [concrete].', req: { 'astro_station': true } },
				},
				effects: [
					{ type: 'convert', from: { 'coal': 6, 'alcohol pot': 0.5, 'water': 4 }, into: { 'astro_fuel': 10 }, every: 3, mode: 'fuel' },
					{ type: 'convert', from: { 'oil': 10 }, into: { 'astro_fuel': 15 }, every: 3, mode: 'oilfuel' },
					{ type: 'convert', from: { 'astro_helium': 1, 'water': 10 }, into: { 'astro_fuel': 25 }, every: 3, mode: 'heliumfuel' },
					{ type: 'convert', from: { 'strong metal ingot': 4, 'soft metal ingot': 2, 'glass': 1 }, into: { 'astro_parts': 4 }, every: 3, mode: 'parts' },
					{ type: 'convert', from: { 'astro_star_metal': 1, 'strong metal ingot': 4 }, into: { 'astro_parts': 12 }, every: 3, mode: 'starparts' },
					{ type: 'convert', from: { 'astro_parts': 12 }, into: { 'astro_rocket': 1 }, every: 6, mode: 'rocket' },
					{ type: 'convert', from: { 'astro_parts': 5, 'glass': 10, 'concrete': 10 }, into: { 'astro_module': 1 }, every: 6, mode: 'module' },
					{ type: 'mult', value: 1.25, req: { 'astro_guidance': true } },
				],
				req: { 'astro_rocketry': true },
				category: 'astro',
				priority: 4,
			});

			var padModes = { 'off': G.MODE_OFF }, padEffects = [];
			for (var id in MISSIONS) (function (id) {
				var m = MISSIONS[id], req = {};
				req[m.tech] = true;
				padModes[id] = { name: m.name, icon: m.icon, req: req };
				Object.defineProperty(padModes[id], 'desc', { enumerable: true, get: function () { return missionText(m); } });
				padEffects.push({ type: 'function', func: function (me) { launch(me, id); }, every: 20, mode: id });
			})(id);
			new G.Unit({
				name: 'astro_launch_pad',
				displayName: 'Launch pad',
				desc: '@launches one mission every 20 days, as long as it has everything it needs<>Choose a mission for each pad. Point at the mission button to see its chance of success and what it is waiting for.',
				icon: ic(2, 2),
				cost: { 'basic building materials': 2000, 'concrete': 200, 'strong metal ingot': 100 },
				use: { 'worker': 15, 'land': 8, 'metal tools': 10 },
				limitPer: { 'population': 400 },
				gizmos: true,
				modes: padModes,
				effects: padEffects,
				req: { 'astro_rocketry': true },
				category: 'astro',
				priority: 3,
			});
			new G.Unit({
				name: 'astro_mission_control',
				displayName: 'Mission control',
				desc: '@<b>+8% chance of success</b> for every launch@turns [astro_star_charts] into [astro_data]@you only ever need one<>A room full of people staring at the same dot.',
				icon: ic(3, 2),
				cost: { 'basic building materials': 3000, 'glass': 100 },
				use: { 'worker': 30, 'land': 3 },
				limitPer: { 'land': 1000000000 },
				effects: [
					{ type: 'convert', from: { 'astro_star_charts': 5 }, into: { 'astro_data': 1 }, every: 2 },
				],
				req: { 'astro_guidance': true },
				category: 'astro',
				priority: 3,
			});
			new G.Unit({
				name: 'astro_academy',
				displayName: 'Astronaut academy',
				desc: '@trains [adult]s to become [astro_astronaut]s@each academy keeps up to 10 [astro_astronaut]s ready<>Spinning chairs, cold baths and a very long exam.',
				icon: ic(4, 2),
				cost: { 'basic building materials': 1500, 'glass': 50 },
				use: { 'worker': 8, 'land': 4 },
				upkeep: { 'food': 5, 'water': 5 },
				limitPer: { 'population': 500 },
				effects: [
					{
						type: 'function', every: 10, func: function (me) {
							var schools = me.amount - me.idle, room = schools * 10 - freeOf('astro_astronaut');
							var n = Math.min(room, Math.floor(freeOf('worker')), Math.floor(amountOf('adult')), randomFloor(schools * (G.has('astro_star_children') ? 0.75 : 0.5)));
							if (n > 0) { G.lose('adult', n, 'astronaut training'); G.gain('astro_astronaut', n, 'astronaut training'); }
						},
					},
				],
				req: { 'astro_crewed_flight': true },
				category: 'astro',
				priority: 3,
			});
			new G.Unit({
				name: 'astro_space_station',
				displayName: 'Space station',
				desc: '@sends back plenty of [astro_data]@makes people look up and smile<>A home with no up or down.',
				icon: ic(5, 2),
				cost: { 'astro_module': 8, 'astro_rocket': 4, 'astro_fuel': 200 },
				use: { 'astro_astronaut': 3 },
				upkeep: { 'food': 5, 'water': 5 },
				limitPer: { 'population': 1000 },
				effects: [
					{ type: 'gather', what: { 'astro_data': 2.5, 'happiness': 5 } },
					{ type: 'gather', what: { 'happiness': 10 }, req: { 'astro_overview': true } },
					{ type: 'mult', value: 1.3, req: { 'astro_life_support': true } },
				],
				req: { 'astro_station': true },
				category: 'astro',
				priority: 2,
			});
			new G.Unit({
				name: 'astro_lunar_base',
				displayName: 'Lunar base',
				desc: '@provides 40 [housing]@sends back [astro_data]<>The view of home is free of charge.',
				icon: ic(6, 2),
				cost: { 'astro_module': 6, 'astro_rocket': 3, 'astro_fuel': 200 },
				use: { 'astro_moon_land': 5, 'astro_astronaut': 1 },
				effects: [
					{ type: 'provide', what: { 'housing': 40 } },
					{ type: 'gather', what: { 'astro_data': 0.8 } },
					{ type: 'mult', value: 1.3, req: { 'astro_life_support': true } },
				],
				req: { 'astro_lunar_settlement': true },
				category: 'astro',
				priority: 2,
			});
			new G.Unit({
				name: 'astro_lunar_mine',
				displayName: 'Lunar mine',
				desc: '@digs up [astro_helium], [astro_moon_rock] and some [iron ore] and [cobalt ore]<>Everything is lighter up here, except the dust in your boots.',
				icon: ic(7, 2),
				cost: { 'astro_module': 3, 'astro_rocket': 2, 'astro_fuel': 150 },
				use: { 'astro_moon_land': 5, 'astro_astronaut': 1, 'metal tools': 5 },
				effects: [
					{ type: 'gather', what: { 'astro_helium': 0.8, 'astro_moon_rock': 0.15, 'iron ore': 30, 'cobalt ore': 10 } },
					{ type: 'mult', value: 1.3, req: { 'astro_life_support': true } },
				],
				req: { 'astro_lunar_settlement': true },
				category: 'astro',
				priority: 2,
			});
			new G.Unit({
				name: 'astro_mars_dome',
				displayName: 'Martian dome',
				desc: '@provides 120 [housing]@sends back [astro_data]<>A whole village under glass, with a pink sky and a blue sunset.',
				icon: ic(0, 3),
				cost: { 'astro_module': 12, 'astro_rocket': 4, 'astro_fuel': 400 },
				use: { 'astro_mars_land': 5, 'astro_astronaut': 2 },
				effects: [
					{ type: 'provide', what: { 'housing': 120 } },
					{ type: 'gather', what: { 'astro_data': 2 } },
				],
				req: { 'astro_mars_colony': true },
				category: 'astro',
				priority: 2,
			});
			new G.Unit({
				name: 'astro_mars_greenhouse',
				displayName: 'Martian greenhouse',
				desc: '@grows large amounts of [vegetables] and [fruit]@is never slowed down by a [drought]<>The tomatoes are enormous. Nobody knows why.',
				icon: ic(1, 3),
				cost: { 'astro_module': 5, 'astro_rocket': 2, 'seeds': 50 },
				use: { 'astro_mars_land': 3, 'worker': 4 },
				upkeep: { 'water': 10 },
				effects: [
					{ type: 'gather', what: { 'vegetables': 120, 'fruit': 80 } },
					{ type: 'mult', value: 1.5, req: { 'astro_terraforming': true } },
				],
				req: { 'astro_mars_colony': true },
				category: 'astro',
				priority: 2,
			});
			new G.Unit({
				name: 'astro_terraformer',
				displayName: 'Terraformer',
				desc: '@slowly adds [astro_mars_land]@improves [health] and [happiness]<>It breathes out clouds. One day it will rain, and everybody will go outside to get wet.',
				icon: ic(2, 3),
				cost: { 'astro_module': 20, 'astro_rocket': 6, 'astro_star_metal': 20 },
				use: { 'astro_mars_land': 4, 'astro_astronaut': 2 },
				upkeep: { 'astro_helium': 0.5 },
				effects: [
					{ type: 'gather', what: { 'astro_mars_land': 0.1, 'health': 15, 'happiness': 15 } },
				],
				req: { 'astro_terraforming': true },
				category: 'astro',
				priority: 1,
			});
			new G.Unit({
				name: 'astro_ark',
				displayName: 'Ark of the stars',
				desc: '@leads to the <b>Starbound Victory</b><>A ship the size of a city, built to carry your people to another sun. Those who leave will never arrive, but their grandchildren will.',
				wonder: 'astro_starbound',
				icon: ic(1, 4),
				wideIcon: ic(0, 4),
				cost: { 'basic building materials': 5000, 'astro_module': 10, 'astro_rocket': 10 },
				costPerStep: { 'astro_parts': 15, 'astro_module': 1, 'astro_star_metal': 2, 'astro_fuel': 50, 'strong metal ingot': 50 },
				steps: 150,
				messageOnStart: 'You begin to build the Ark of the stars. Piece by piece, a new light grows in the night sky.',
				finalStepCost: { 'population': 1000, 'astro_astronaut': 30, 'astro_helium': 500, 'food': 50000 },
				finalStepDesc: 'The Ark is ready to leave. 1,000 of your [population,people] and 30 [astro_astronaut]s must board it and say goodbye forever.',
				use: { 'land': 10, 'worker': 20, 'metal tools': 20 },
				req: { 'astro_starship': true, 'trial': false },
				category: 'wonder',
			});

			new G.Achiev({
				tier: 7,//a row of its own, so that Magix's own rows can still be completed without this mod
				name: 'astro_starbound',
				displayName: '<font color="#8fb8ff">Starbound</font>',
				desc: 'Finish the <b>Ark of the stars</b> and send your people to another sun.',
				fromWonder: 'astro_starbound',
				icon: ic(1, 4),
				wideIcon: ic(0, 4),
				effects: [
					{ type: 'addFastTicksOnStart', amount: 600 },
					{ type: 'addFastTicksOnResearch', amount: 75 },
				],
				civ: 0,
			});

			/*=====================================================================================
			TECHNOLOGIES
			=======================================================================================*/
			function tech(name, displayName, icon, cost, req, desc, more) {
				var t = { name: name, displayName: displayName, desc: desc, icon: icon, cost: cost, req: req, category: 'tier1' };
				for (var i in more) t[i] = more[i];
				new G.Tech(t);
			}
			//on the ground
			tech('astro_stargazing', 'Stargazing', techIcon(6, 1), { 'insight': 25 },
				{ 'oral tradition': true, 'sedentism': true },
				'@unlocks [astro_stargazer]s, who draw [astro_star_charts]@your people start to notice comets, eclipses and meteor showers<>The same lights come back every night. Somebody should write this down.',
				{ chance: 2, tutorialMesg: ['tutorial', 'Stargazers make star charts, which are needed to research space. It is a long road, so a few of them are enough for now.', ic(0, 0)] });
			tech('astro_calendar', 'Sky calendar', techIcon(1, 5), { 'insight': 45, 'astro_star_charts': 40 },
				{ 'astro_stargazing': true, 'maths': true },
				'@[gatherer]s, [hunter]s and [fisher]s work 5% better, because they know the seasons@[astro_stargazer]s work 25% faster@eclipses are celebrated instead of feared',
				{ category: 'upgrade' });
			tech('astro_astronomy', 'Astronomy', techIcon(7, 1), { 'insight': 95, 'astro_star_charts': 120 },
				{ 'astro_stargazing': true, 'glass-crafting': true, 'maths II': true },
				'@unlocks [astro_observatory,Observatories]@[astro_stargazer]s work 50% faster with a telescope<>The Moon has mountains. Nobody believed it at first.');
			tech('astro_motion', 'Laws of motion', techIcon(4, 4), { 'insight': 700, 'astro_star_charts': 600 },
				{ 'astro_astronomy': true, 'maths III': true },
				'@[astro_observatory,Observatories] work 50% faster@every future launch has a 3% higher chance of success<>What goes up must come down, unless it goes up fast enough.',
				{ category: 'upgrade' });
			//into orbit
			tech('astro_rocketry', 'Rocketry', techIcon(4, 0), { 'insight': 1000, 'astro_star_charts': 1000 },
				{ 'astro_motion': true, 'physics': true, 'steel-making': true, 'alcohol brewing': true, 'concrete making': true },
				'@unlocks [astro_workshop]s, which make fuel, parts and rockets@unlocks [astro_launch_pad]s, which launch research rockets to earn [astro_data]<>Point the loud end at the ground.',
				{ tutorialMesg: ['tutorial', 'Set some rocket workshops to fuel, parts and rockets, then set a launch pad to Research rocket. Point at a mission button to see what it still needs.', ic(4, 0)] });
			tech('astro_guidance', 'Guidance systems', techIcon(3, 2), { 'insight': 1000, 'astro_data': 60 },
				{ 'astro_rocketry': true },
				'@unlocks [astro_mission_control]@every launch has an 8% higher chance of success@[astro_workshop]s work 25% faster',
				{ category: 'upgrade' });
			tech('astro_satellites', 'Satellites', techIcon(6, 0), { 'insight': 1100, 'astro_data': 120 },
				{ 'astro_rocketry': true },
				'@[astro_launch_pad]s can launch [astro_satellite]s, which send back [astro_data] every day');
			tech('astro_weather', 'Weather forecasts', techIcon(5, 4), { 'insight': 1100, 'astro_data': 250 },
				{ 'astro_satellites': true },
				'@farms produce 10% more@[fisher]s work 10% better<>Rain on Tuesday. Bring a hat.',
				{ category: 'upgrade' });
			tech('astro_crewed_flight', 'Crewed spaceflight', techIcon(5, 0), { 'insight': 1200, 'astro_data': 500 },
				{ 'astro_satellites': true, 'astro_guidance': true },
				'@unlocks [astro_academy,Astronaut academies], which train [astro_astronaut]s@[astro_launch_pad]s can launch crewed flights@unlocks the [astro_launch_rules] policy<>When a crewed mission fails, the crew has a 50% chance to escape.');
			tech('astro_reusable', 'Reusable rockets', techIcon(6, 4), { 'insight': 1300, 'astro_data': 800 },
				{ 'astro_crewed_flight': true },
				'@each [astro_rocket] has a 40% chance to land again and be reused, even when the mission fails',
				{ category: 'upgrade' });
			tech('astro_station', 'Orbital stations', techIcon(5, 2), { 'insight': 1300, 'astro_data': 1000 },
				{ 'astro_crewed_flight': true },
				'@unlocks [astro_space_station]s, a steady source of [astro_data]@[astro_workshop]s can build [astro_module]s');
			//to the Moon and beyond
			tech('astro_moon_landing', 'Moon landing', techIcon(5, 3), { 'insight': 1400, 'astro_data': 1500 },
				{ 'astro_crewed_flight': true },
				'@[astro_launch_pad]s can launch Moon missions, which bring back [astro_moon_rock] and claim [astro_moon_land]<>One small step, and an enormous amount of paperwork.');
			tech('astro_life_support', 'Life support', techIcon(7, 0), { 'insight': 1400, 'astro_data': 2000 },
				{ 'astro_station': true },
				'@crews have an 80% chance to escape when a mission fails, instead of 50%@[astro_space_station]s, [astro_lunar_base]s and [astro_lunar_mine]s are 30% better<>Air, water and a garden that never stops. Nothing is wasted.',
				{ category: 'upgrade' });
			tech('astro_lunar_settlement', 'Lunar settlement', techIcon(6, 2), { 'insight': 1500, 'astro_data': 2500, 'astro_moon_rock': 30 },
				{ 'astro_moon_landing': true, 'astro_station': true },
				'@unlocks [astro_lunar_base]s, which provide [housing]@unlocks [astro_lunar_mine]s, which dig up [astro_helium]@[astro_workshop]s can make [astro_fuel] from [astro_helium]');
			tech('astro_deep_space', 'Deep space probes', techIcon(4, 3), { 'insight': 1400, 'astro_data': 1800 },
				{ 'astro_satellites': true, 'astro_guidance': true },
				'@[astro_launch_pad]s can launch deep space probes, which earn a lot of [astro_data]@[astro_observatory,Observatories] also gather some [astro_data]');
			tech('astro_asteroid_mining', 'Asteroid mining', techIcon(3, 3), { 'insight': 1500, 'astro_data': 4000 },
				{ 'astro_deep_space': true, 'astro_reusable': true },
				'@[astro_launch_pad]s can mine asteroids for [astro_star_metal], [platinum ore], [gold ore] and [nickel ore]@[astro_workshop]s can make many [astro_parts] from [astro_star_metal]');
			tech('astro_mars_voyage', 'Voyage to Mars', techIcon(6, 3), { 'insight': 1600, 'astro_data': 6000, 'astro_helium': 50 },
				{ 'astro_lunar_settlement': true, 'astro_life_support': true },
				'@[astro_launch_pad]s can launch Mars missions, which bring back [astro_mars_sample] and claim [astro_mars_land]<>Pack a good book. Pack several.');
			tech('astro_mars_colony', 'Martian colony', techIcon(0, 3), { 'insight': 1600, 'astro_data': 8000, 'astro_mars_sample': 20 },
				{ 'astro_mars_voyage': true },
				'@unlocks [astro_mars_dome]s, which provide a lot of [housing]@unlocks [astro_mars_greenhouse]s, which grow a lot of [food]');
			tech('astro_terraforming', 'Terraforming', techIcon(2, 3), { 'insight': 1800, 'astro_data': 12000, 'astro_mars_sample': 30 },
				{ 'astro_mars_colony': true, 'astro_asteroid_mining': true },
				'@unlocks [astro_terraformer]s, which slowly turn Mars into a second home@[astro_mars_greenhouse]s grow 50% more');
			tech('astro_starship', 'Starships', techIcon(7, 4), { 'insight': 1800, 'astro_data': 16000, 'astro_star_metal': 50 },
				{ 'astro_mars_colony': true, 'astro_asteroid_mining': true, 'monument-building': true },
				'@unlocks the [astro_ark], a wonder that leads to the <b>Starbound Victory</b><>The sky was never the limit.');

			/*=====================================================================================
			TRAITS & POLICIES
			=======================================================================================*/
			new G.Trait({
				name: 'astro_sky_stories',
				displayName: 'Stories in the stars',
				desc: '@[astro_stargazer]s bring a little [happiness]<>That one is a hunter. That one is a bear. That one is probably a spoon.',
				icon: techIcon(5, 5),
				cost: { 'culture': 5 },
				chance: 10,
				req: { 'astro_stargazing': true },
				category: 'culture',
			});
			new G.Trait({
				name: 'astro_space_fever',
				displayName: 'Space fever',
				desc: '@successful missions bring back 10% more<>Every child has a paper rocket, and every one of them is flying it indoors.',
				icon: techIcon(2, 5),
				cost: { 'culture': 20 },
				chance: 10,
				req: { 'astro_satellites': true },
				category: 'culture',
			});
			new G.Trait({
				name: 'astro_overview',
				displayName: 'One small world',
				desc: '@[astro_space_station]s bring three times as much [happiness]<>Astronauts return quieter and kinder. They all describe the same blue marble.',
				icon: techIcon(7, 4),
				cost: { 'culture': 20 },
				chance: 10,
				req: { 'astro_station': true },
				category: 'culture',
			});
			new G.Trait({
				name: 'astro_star_children',
				displayName: 'Children of the Moon',
				desc: '@[astro_academy,Astronaut academies] train 50% faster<>The first children born on the Moon think that the ground is a strange place to live.',
				icon: techIcon(4, 5),
				cost: { 'culture': 20 },
				chance: 10,
				req: { 'astro_lunar_settlement': true },
				category: 'knowledge',
			});
			new G.Trait({
				name: 'astro_signal',
				displayName: 'We are not alone',
				desc: '@[astro_observatory,Observatories] bring [astro_data] twice as fast<>A faint sound repeats every eleven hours, far beyond the last planet. Somebody is counting.',
				icon: techIcon(3, 5),
				cost: { 'culture': 30 },
				chance: 20,
				req: { 'astro_deep_space': true },
				category: 'knowledge',
			});
			G.getDict('astro_observatory').effects.push({ type: 'gather', what: { 'astro_data': 0.1 }, req: { 'astro_signal': true } });

			new G.Policy({
				name: 'astro_launch_rules',
				displayName: 'Launch rules',
				desc: 'Decide how much risk your [astro_launch_pad]s may take.',
				icon: ic(2, 5),
				cost: { 'influence': 1 },
				startMode: 'normal',
				req: { 'astro_crewed_flight': true },
				modes: {
					'careful': { name: 'Careful', desc: 'Check everything twice. Launches have an 8% higher chance of success, but happen half as often.' },
					'normal': { name: 'Normal', desc: 'Launch every 20 days.' },
					'daring': { name: 'Daring', desc: 'Push the limits. Missions bring back 40% more, but have a 12% lower chance of success. Astronauts will be lost more often.' },
				},
				category: 'population',
			});

			/*=====================================================================================
			CHANGES TO OTHER UNITS
			=======================================================================================*/
			function boost(names, value, tech) {
				names.forEach(function (name) {
					var req = {};
					req[tech] = true;
					if (G.dict[name] && G.dict[name].type == 'unit') G.dict[name].effects.push({ type: 'mult', value: value, req: req });
				});
			}
			boost(['gatherer', 'hunter', 'fisher'], 1.05, 'astro_calendar');
			boost(['fisher', 'wheat farm', 'vegetable farm', 'sugar cane farm', 'mushroom farm',
				//farms from Fields & Remedies, More Medicines and Global Agriculture, if you use them
				'crop plot', 'herb garden', 'orchard', 'greenhouse', 'physic garden',
				'gagri_grafted_orchard', 'gagri_rice_fish_paddy', 'gagri_mountain_terrace', 'gagri_milpa_plot', 'gagri_chinampa', 'gagri_waru_waru', 'gagri_three_field_farm', 'gagri_zai_pit_farm'], 1.1, 'astro_weather');
		},
	});
})();
