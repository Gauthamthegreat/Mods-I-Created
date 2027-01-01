/*
	PLAGUES & PANDEMICS
	A NeverEnding Legacy mod that makes disease far more dangerous. Made to be used with Magix.

	Load it AFTER magixUtils.js and magix.js. Its place among your other mods does not matter.
	It does not need any other mod, but medicines and hospitals from other mods help against plagues.

	Everything this mod adds has an id starting with plague_.
	The easiest numbers to change are in STRAINS and DANGER, just below.

	NOTE FOR ANYONE EDITING THIS FILE: the game saves things by their order.
	Changing numbers, icons and text is safe. Adding, removing or reordering resources, units,
	techs, traits, policies or STRAINS will scramble saves that already use the mod.
*/
(function () {
	//The icons are stored inside this file, so there is no image to host separately.
	var ICONS = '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';
	function iconSheet() {
		if (window.plagueModSheet) return window.plagueModSheet;//this file can run more than once per session
		var url = 'data:image/png;base64,' + ICONS;
		try {
			var raw = atob(ICONS), bytes = new Uint8Array(raw.length);
			for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
			url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
		} catch (e) { }
		window.plagueModSheet = url;
		return url;
	}

	G.AddData({
		name: 'Plagues & Pandemics',
		author: 'Adele',
		desc: 'Disease becomes a real threat. Crowding, unburied bodies, rotten food and poor health raise your plague risk, and sooner or later an outbreak will sweep through your people. Fight back with plague doctors, quarantine houses, rat catchers and better medicine.',
		engineVersion: 1,
		manifest: 0,
		sheets: { 'plagueSheet': iconSheet() },
		func: function () {
			//Magix's second race (elves) uses different research resources, so this mod stays out of its way.
			if (G.modsByName['Elves'] || !G.dict['healer'] || !G.dict['sick']) return;

			var S = 'plagueSheet', MAGIX = !!G.dict['medicaments brewing'];
			var HERBS = G.dict['herbs'] ? 'herbs' : 'herb';//the game without Magix spells it differently
			function ic(x, y) { return [x, y, S]; }
			function techIcon(x, y) { return [x, y, S, 5, 2, S]; }

			/*=====================================================================================
			THE DISEASES
			spread: how many people each infected person passes it to at the start of an outbreak
			reach: the largest share of your people that could ever catch it
			days: how long someone stays infectious
			death: the share of infected people who die if nothing is done
			pop: the population needed before it can appear
			weight: how likely it is to be the one that strikes, compared to the others
			=======================================================================================*/
			var STRAINS = [
				{ name: 'Bloody flux', icon: ic(2, 0), spread: 1.8, reach: 0.35, days: 20, death: 0.06, pop: 40, weight: function () { return 3 + 6 * ratio('muddy water', 2); }, desc: 'Comes from dirty water. Common, but rarely deadly.' },
				{ name: 'Sweating fever', icon: ic(3, 0), spread: 2.3, reach: 0.5, days: 12, death: 0.03, pop: 40, weight: function () { return 4; }, desc: 'Spreads very fast and keeps people from working, but most recover.' },
				{ name: 'Wasting cough', icon: ic(5, 0), spread: 1.7, reach: 0.25, days: 50, death: 0.25, pop: 150, weight: function () { return 2; }, desc: 'Slow and stubborn. It can linger for a year or more.' },
				{ name: 'Red pox', icon: ic(4, 0), spread: 2.2, reach: 0.4, days: 25, death: 0.25, pop: 250, weight: function () { return 2.5; }, desc: 'Covers the skin in red spots. Kills one in four. [plague_variolation] works best against it.' },
				{ name: 'Black death', icon: ic(6, 0), spread: 2, reach: 0.45, days: 20, death: 0.5, pop: 600, weight: function () { return 1 + 3 * ratio('spoiled food', 2); }, desc: 'Carried by rats and drawn to rotting food. Kills half of those who catch it.' },
				{ name: 'Dark blight', icon: ic(7, 0), spread: 1.8, reach: 0.35, days: 30, death: 0.35, pop: 400, weight: function () { return amount('dark essence') >= 1 ? 1.5 : 0; }, desc: 'A sickness that seeps out of [dark essence].' },
			];
			//how each setting of the "disease danger" policy changes things
			var DANGER = {
				'mild': { risk: 0.6, spread: 0.85, death: 0.6 },
				'normal': { risk: 1, spread: 1, death: 1 },
				'deadly': { risk: 1.5, spread: 1.15, death: 1.4 },
			};
			var SAFE_YEARS = 5;//no outbreaks before this year
			var REST_DAYS = 450;//days of calm after an outbreak ends
			var MOST_HEALED = 0.025;//the largest share of infectious people that healing can remove per day
			var MAX_RISK = 75;//the highest possible yearly chance of an outbreak, in %

			/*=====================================================================================
			HELPERS
			=======================================================================================*/
			function amount(name) { return G.dict[name] && G.dict[name].type == 'res' ? G.getRes(name).amount || 0 : 0; }
			function set(name, value) { G.getRes(name).amount = Math.max(0, Math.round(value)); }
			function people() { return amount('population'); }
			function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
			//0 when you have none, 1 when you have at least "full" of it per person
			function ratio(name, full) { var pop = people(); return pop > 0 ? clamp(amount(name) / pop / full, 0, 1) : 0; }
			function known(name) { return !!(G.dict[name] && G.dict[name].type != 'policy' && G.has(name)); }
			function policy(name) { return G.policyByName[name] ? G.checkPolicy(name) : 0; }
			function danger() { return DANGER[policy('plague_danger')] || DANGER['normal']; }
			function mood(n, why) {
				if (typeof changeHappiness == 'function' && MAGIX) changeHappiness(n, why);
				else G.gain('happiness', n, why);
			}
			function percent(x) { return Math.round(x * 100) + '%'; }
			//how many working units have a name that matches (this finds hospitals from any mod)
			function working(pattern) {
				var n = 0;
				for (var i in G.unitsOwned) {
					var me = G.unitsOwned[i];
					if (me && me.unit && pattern.test(me.unit.name) && !(me.mode && me.mode.id == 'off')) n += Math.max(0, me.amount - me.idle);
				}
				return n;
			}
			function strain() { return STRAINS[amount('plague_strain') - 1]; }
			//the cheat and trial rules of Magix come first
			function paused() { return people() <= 0 || known('trial') || policy('disable aging') == 'on'; }

			/*=====================================================================================
			RISK: the chance of an outbreak within a year, in %
			=======================================================================================*/
			function risk() {
				var pop = people(), list = [], total = 0;
				if (pop < 40 || G.year < SAFE_YEARS) return { total: 0, list: [] };
				function add(name, n) { if (n >= 0.5) { total += n; list.push([name, '+' + Math.round(n) + '%']); } }
				function cut(name, mult) { if (mult < 0.995) { total *= mult; list.push([name, '-' + percent(1 - mult) + ' of the total']); } }
				add('Crowding', clamp(5 + 8 * Math.log10(pop / 40), 0, 35));
				add('Unburied bodies', 15 * ratio('corpse', 0.1));
				add('Poor health', clamp(-amount('health') / pop * 0.15, 0, 15));
				add('Rotten food and rats', 10 * ratio('spoiled food', 3));
				add('Dirty water', 6 * ratio('muddy water', 3));
				add('Homelessness', 10 * clamp((pop - 15 - amount('housing')) / pop * 2, 0, 1));
				cut('Good health', 1 - clamp(amount('health') / pop * 0.003, 0, 0.2));
				if (known('plague_latrines')) cut('Latrines', 0.8);
				cut('Rat catchers', 1 - 0.35 * clamp(working(/^plague_rat_catcher$/) * 150 / pop, 0, 1));
				if (known('sanitation')) cut('Sanitation', 0.9);
				if (known('plague_germ_theory')) cut('Germ theory', 0.8);
				var d = danger().risk;
				if (d < 1) cut('Mild diseases', d);
				if (d > 1) { total *= d; list.push(['Deadly diseases', '+' + percent(d - 1) + ' of the total']); }
				return { total: clamp(total, 1, MAX_RISK), list: list };
			}

			/*=====================================================================================
			OUTBREAKS
			=======================================================================================*/
			function spreadMult() {
				var m = danger().spread;
				var places = Math.max(1, amount('plague_infected'), people() * 0.05);//enough places for the infected, and for everyone who has to be checked
				m *= 1 - 0.6 * clamp(working(/^plague_ward$/) * 10 / places, 0, 1);
				if (policy('plague_quarantine') == 'watch') m *= 0.85;
				if (policy('plague_quarantine') == 'lockdown') m *= 0.65;
				if (known('plague_latrines') && amount('plague_strain') == 1) m *= 0.8;
				if (known('plague_germ_theory')) m *= 0.8;
				if (known('sanitation')) m *= 0.92;
				m *= 1 + 0.3 * ratio('corpse', 0.15);
				return m;
			}
			function deathMult() {
				var m = danger().death, sick = Math.max(1, amount('sick'));
				if (known('plague_contagion')) m *= 0.9;
				if (known('plague_variolation')) m *= (amount('plague_strain') == 4 ? 0.5 : 0.85);
				m *= 1 - 0.25 * clamp(working(/^plague_doctor$/) * 15 / sick, 0, 1);
				m *= 1 - 0.3 * clamp(working(/hospital|clinic/i) * 50 / sick, 0, 1);
				//medicines from Fields & Remedies and More Medicines
				m *= 1 - 0.3 * clamp((amount('remedies') + amount('crafted medicines')) / sick, 0, 1);
				return m;
			}
			function reach(s) {
				var m = s.reach * (amount('plague_pandemic') ? 1.35 : 1);
				if (known('plague_hardened')) m *= 0.85;
				if (known('plague_variolation')) m *= 0.85;
				if (known('inoculation')) m *= 0.8;//Fields & Remedies
				return m * (1 - amount('plague_immunity') / 1000);
			}
			function infect(n, why) {
				//picks people of every age, the youngest and oldest more often
				var weights = { 'baby': 1.5, 'child': 1.2, 'adult': 1, 'elder': 1.5 }, total = 0, done = 0;
				for (var i in weights) total += amount(i) * weights[i];
				if (!(total > 0)) return 0;
				n = Math.min(n, total * 0.5);
				for (var i in weights) done += G.lose(i, randomFloor(n * amount(i) * weights[i] / total), why);
				G.gain('sick', done, why);
				return done;
			}
			function message(type, text, icon) { G.Message({ type: type, text: text, icon: icon }); }

			var lastSick = -1;//used to notice how many people were healed since yesterday
			function begin() {
				var pop = people(), options = [], total = 0;
				for (var i = 0; i < STRAINS.length; i++) {
					var w = pop >= STRAINS[i].pop ? STRAINS[i].weight() : 0;
					options.push(w); total += w;
				}
				if (!(total > 0)) return;
				var roll = Math.random() * total, pick = 0;
				while (pick < options.length - 1 && roll >= options[pick]) { roll -= options[pick]; pick++; }
				set('plague_strain', pick + 1);
				set('plague_pandemic', pop >= 1000 && Math.random() < 0.2 ? 1 : 0);
				set('plague_days', 0); set('plague_cases', 0); set('plague_deaths', 0); set('plague_stage', 0);
				var n = infect(Math.max(5, pop * 0.006), 'plague');
				set('plague_infected', n); set('plague_cases', n);
				lastSick = amount('sick');
				var s = STRAINS[pick];
				message('bad tall', (amount('plague_pandemic') ? '<b>A pandemic has reached your people!</b> ' : '<b>An outbreak has begun!</b> ') + 'The first cases of <b>' + s.name + '</b> have been found.<br>' + G.parse(s.desc), s.icon);
			}
			function end() {
				var s = strain(), cases = amount('plague_cases'), deaths = amount('plague_deaths'), pop = Math.max(1, people());
				var small = cases < pop * 0.05;
				message(small ? 'good tall' : 'important tall', '<b>' + s.name + (small ? ' has been contained.</b>' : ' has burned itself out.</b>') + '<br>It lasted ' + B(amount('plague_days')) + ' days. ' + B(cases) + ' ' + (cases == 1 ? 'person' : 'people') + ' fell sick and ' + B(deaths) + ' died.', s.icon);
				set('plague_immunity', Math.min(600, amount('plague_immunity') + 600 * Math.min(1, cases / (pop + deaths))));
				set('plague_infected', 0); set('plague_strain', 0); set('plague_rest', REST_DAYS);
				G.gain('plague_survived', 1);
				if (amount('plague_survived') >= 3 && !G.has('plague_hardened')) {
					G.gainTrait(G.traitByName['plague_hardened']);
					message('important tall', 'After living through so many plagues, your people have become <b>' + G.traitByName['plague_hardened'].displayName + '</b>.', ic(3, 2));
				}
			}
			function spreadOneDay() {
				var s = strain(), pop = people(), sick = amount('sick'), infected = amount('plague_infected');
				//people who were healed stop spreading it, but many pass it on before they look sick,
				//so healers alone can only slow an outbreak down by this much per day
				if (lastSick > sick && lastSick > 0) infected = randomFloor(infected * Math.max(1 - MOST_HEALED, sick / lastSick));

				//new cases
				var most = reach(s), caught = amount('plague_cases') / Math.max(1, pop + amount('plague_deaths'));
				var left = clamp((most - caught) / s.reach, 0, 2);
				var fresh = infect(randomFloor(infected * s.spread / s.days * spreadMult() * left * (0.6 + 0.8 * Math.random())), 'plague');

				//deaths and recoveries
				var over = infected / s.days, rate = clamp(s.death * deathMult(), 0, 0.9);
				var died = pop > 25 ? G.lose('sick', randomFloor(over * rate), 'plague') : 0;
				var better = G.lose('sick', randomFloor(over * (1 - rate)), 'healing');
				G.gain('corpse', died, 'plague');
				G.gain('adult', better, 'healing from sickness');
				if (G.dict['died this year']) G.getRes('died this year').amount += died;
				if (died > 0) mood(-died * 15 * (known('plague_ring_dances') ? 0.5 : 1), 'plague');
				G.gain('health', -infected * 0.05, 'plague');
				if (policy('plague_quarantine') == 'watch') mood(-pop * 0.05, 'quarantine');
				if (policy('plague_quarantine') == 'lockdown') mood(-pop * 0.2, 'quarantine');

				infected = Math.max(0, infected + fresh - randomFloor(over));
				set('plague_infected', infected);
				set('plague_cases', amount('plague_cases') + fresh);
				set('plague_deaths', amount('plague_deaths') + died);
				set('plague_days', amount('plague_days') + 1);
				lastSick = amount('sick');
				if (amount('plague_stage') == 0 && infected >= 10 && infected > pop * 0.08) {
					set('plague_stage', 1);
					message('bad tall', '<b>' + s.name + ' is out of control!</b> ' + B(infected) + ' people are infected. ' + (known('plague_quarantine_lore') ? 'Build more [plague_ward]s or start a lockdown.'.replace(/\[plague_ward\]/, 'quarantine house') : 'Healers and proper burials will help.'), ic(1, 2));
				}
				if (infected < 1 || amount('plague_days') > 900) end();
			}

			/*=====================================================================================
			RESOURCES
			=======================================================================================*/
			G.resCategories['plague_info'] = {
				name: '<font color="#e06a5a">Plagues</font>',
				base: [],
				side: [],
			};
			var RISK_DESC = 'The chance that an outbreak strikes within a year.';
			new G.Res({
				name: 'plague_risk',
				displayName: 'Plague risk',
				desc: RISK_DESC,
				icon: ic(1, 0),
				category: 'plague_info',
				colorGood: '#f44', colorBad: 'lime',
				getDisplayAmount: function () { return Math.round(this.amount) + '%'; },
				tick: function (me) {
					if (paused()) { me.amount = 0; lastSick = -1; return; }
					var r = risk(), rest = amount('plague_rest');
					me.amount = Math.round(r.total);
					var str = RISK_DESC + '//';
					if (strain()) str += 'An outbreak is happening right now.';
					else if (rest > 0) str += '<b>Your people are safe for about ' + B(rest) + ' more days</b>, because the last plague has only just passed.';
					else if (!r.list.length) str += 'Small and young tribes are safe. This changes from year ' + SAFE_YEARS + ', once you have 40 [population,people].';
					if (r.list.length) {
						str += '<div style="text-align:left;">';
						for (var i = 0; i < r.list.length; i++) str += '<div>' + r.list[i][0] + ': <b>' + r.list[i][1] + '</b></div>';
						str += '</div>';
					}
					me.desc = str;

					//everyday sickness also gets more common
					if (r.total > 0) infect(randomFloor(people() * 0.00003 * r.total / 25 * 2 * Math.random()), 'disease');

					if (strain()) spreadOneDay();
					else {
						lastSick = -1;
						if (rest > 0) set('plague_rest', rest - 1);
						else if (r.total > 0 && Math.random() < 1 - Math.pow(1 - r.total / 100, 1 / 300)) begin();
					}
					//immunity fades over about twenty years
					if (G.tick % 30 == 0 && amount('plague_immunity') > 0) set('plague_immunity', amount('plague_immunity') * 0.99 - 1);
				},
			});
			new G.Res({
				name: 'plague_infected',
				displayName: 'Infected',
				desc: 'People carrying the current plague.',
				icon: ic(0, 0),
				category: 'plague_info',
				colorGood: '#f44', colorBad: 'lime',
				tick: function (me) {
					var s = strain();
					me.hidden = !s;
					if (!s) return;
					me.displayName = 'Infected (' + s.name + ')';
					me.icon = s.icon;
					me.desc = 'People carrying <b>' + s.name + '</b>. Most of them are [sick], and the rest feel fine but can still pass it on.//' + s.desc + '//' +
						(amount('plague_pandemic') ? '<b>This is a pandemic</b>, so it can reach many more people than usual.//' : '') +
						'Day ' + B(amount('plague_days')) + ': ' + B(amount('plague_cases')) + ' people have caught it so far and ' + B(amount('plague_deaths')) + ' have died. About ' + percent(clamp(s.death * deathMult(), 0, 0.9)) + ' of the infected will die.';
				},
			});
			new G.Res({
				name: 'plague_immunity',
				displayName: 'Immunity',
				desc: 'The share of your people protected by having survived earlier plagues. The higher it is, the fewer people the next plague can reach. It fades as new generations are born.',
				icon: ic(0, 1),
				category: 'plague_info',
				getDisplayAmount: function () { return Math.round(this.amount / 10) + '%'; },
			});
			new G.Res({
				name: 'plague_survived',
				displayName: 'Plagues survived',
				desc: 'How many outbreaks your people have lived through. Something changes in them after the third one.',
				icon: ic(1, 2),
				category: 'plague_info',
			});
			//these remember the current outbreak in your save
			['plague_strain', 'plague_pandemic', 'plague_days', 'plague_cases', 'plague_deaths', 'plague_stage', 'plague_rest'].forEach(function (name) {
				new G.Res({ name: name, desc: 'Used by Plagues & Pandemics.', icon: ic(0, 0), hidden: true });
			});

			/*=====================================================================================
			UNITS
			=======================================================================================*/
			var doctorHeals = { 'sick': 1 };
			doctorHeals[HERBS] = 2;
			new G.Unit({
				name: 'plague_doctor',
				displayName: 'Plague doctor',
				desc: '@heals the [sick] using [' + HERBS + ']@during an outbreak, up to 25% fewer people die if you have 1 [plague_doctor] for every 15 [sick] people<>The long beak is stuffed with herbs to keep the bad air out. Nobody is happy to see one at the door.',
				icon: ic(1, 1),
				cost: {},
				use: { 'worker': 1 },
				upkeep: { 'food': 0.3 },
				effects: [
					{ type: 'convert', from: doctorHeals, into: { 'adult': 1 }, chance: 1 / 3, every: 5 },
					{ type: 'mult', value: 1.3, req: { 'plague_germ_theory': true } },
				],
				req: { 'plague_contagion': true },
				category: 'spiritual',
				priority: 5,
			});
			new G.Unit({
				name: 'plague_ward',
				displayName: 'Quarantine house',
				desc: '@keeps up to 10 people away from everyone else@plagues spread up to 60% slower if you have 1 [plague_ward] for every 200 [population,people], and for every 10 infected<>A red cross on the door, and a bowl of soup on the step.',
				icon: ic(2, 1),
				cost: { 'archaic building materials': 80 },
				use: { 'worker': 1, 'land': 1 },
				upkeep: { 'food': 0.5 },
				req: { 'plague_quarantine_lore': true },
				category: 'civil',
				priority: 5,
			});
			new G.Unit({
				name: 'plague_rat_catcher',
				displayName: 'Rat catcher',
				desc: '@lowers [plague_risk] by up to 35% if you have 1 [plague_rat_catcher] for every 150 [population,people]@catches a little [meat]<>Two terriers, one cat and a great many stories.',
				icon: ic(4, 1),
				cost: {},
				use: { 'worker': 1, 'knapped tools': 1 },
				upkeep: { 'food': 0.2 },
				effects: [
					{ type: 'gather', what: { 'meat': 0.1 } },
				],
				req: { 'plague_rat_catching': true },
				category: 'civil',
				priority: 5,
			});
			new G.Unit({
				name: 'plague_pyre',
				displayName: 'Funeral pyre',
				desc: '@burns 1 [corpse] a day, using 3 [stick]s@each body burned makes people a little less happy<>Unburied bodies raise your [plague_risk] and make plagues spread faster. This is quicker than digging graves, but nobody likes the smell.',
				icon: ic(3, 1),
				cost: { 'archaic building materials': 20 },
				use: { 'worker': 1, 'land': 1 },
				effects: [
					{ type: 'convert', from: { 'corpse': 1, 'stick': 3 }, into: { 'happiness': -2 } },
				],
				req: { 'plague_pyres': true },
				category: 'civil',
				priority: 4,
			});

			/*=====================================================================================
			TECHNOLOGIES
			=======================================================================================*/
			new G.Tech({
				name: 'plague_contagion', displayName: 'Contagion lore', category: 'tier1',
				desc: '@unlocks [plague_doctor]s@10% fewer people die in outbreaks<>Those who sit with the sick become sick. It took us far too long to notice.',
				icon: techIcon(1, 1),
				cost: { 'insight': 15 },
				req: { 'healing': true, 'sedentism': true },
				chance: 3,
				tutorialMesg: ['tutorial', 'Look at Plague risk in your resources to see what could cause the next outbreak. Burying the dead, clean water, enough houses and good health all keep it low.', ic(1, 0)],
			});
			new G.Tech({
				name: 'plague_latrines', displayName: 'Latrines', category: 'tier1',
				desc: '@[plague_risk] is 20% lower@Bloody flux spreads 20% slower<>Dug far from the well, and downhill.',
				icon: techIcon(5, 1),
				cost: { 'insight': 20 },
				req: { 'plague_contagion': true, 'digging': true },
			});
			new G.Tech({
				name: 'plague_pyres', displayName: 'Funeral pyres', category: 'tier1',
				desc: '@unlocks [plague_pyre]s, which burn [corpse]s before they spread disease',
				icon: techIcon(3, 1),
				cost: { 'insight': 20 },
				req: { 'plague_contagion': true, 'burial': true, 'fire-making': true },
			});
			new G.Tech({
				name: 'plague_rat_catching', displayName: 'Rat catching', category: 'tier1',
				desc: '@unlocks [plague_rat_catcher]s, who lower your [plague_risk]',
				icon: techIcon(4, 1),
				cost: { 'insight': 30 },
				req: { 'plague_contagion': true, 'tool-making': true },
			});
			new G.Tech({
				name: 'plague_quarantine_lore', displayName: 'Quarantine', category: 'tier1',
				desc: '@unlocks [plague_ward]s, which slow down outbreaks@unlocks the [plague_quarantine] policy<>Forty days behind a closed door. Long enough to count every knot in the wood.',
				icon: techIcon(2, 1),
				cost: { 'insight': 35 },
				req: { 'plague_contagion': true, 'building': true, 'oral tradition': true },
				chance: 2,
			});
			new G.Tech({
				name: 'plague_variolation', displayName: 'Variolation', category: 'tier1',
				desc: '@plagues can reach 15% fewer people@15% fewer people die in outbreaks, or 50% fewer for Red pox<>A scratch on the arm and a few bad days, instead of a grave.',
				icon: techIcon(7, 1),
				cost: { 'insight': MAGIX ? 200 : 80 },
				req: G.dict['writing'] ? { 'plague_quarantine_lore': true, 'writing': true } : { 'plague_quarantine_lore': true, 'city planning': true },//there is no writing without Magix
			});
			new G.Tech({
				name: 'plague_germ_theory', displayName: 'Germ theory', category: 'upgrade',
				desc: '@[plague_risk] is 20% lower@plagues spread 20% slower@[plague_doctor]s heal 30% more people<>It was never the bad air. It was something far too small to see.',
				icon: techIcon(6, 1),
				cost: { 'insight': MAGIX ? 500 : 120 },
				req: { 'plague_variolation': true, 'plague_latrines': true, 'smelting': true },
			});

			/*=====================================================================================
			TRAITS & POLICIES
			=======================================================================================*/
			new G.Trait({
				name: 'plague_hardened', displayName: 'Plague-hardened',
				desc: '@plagues can reach 15% fewer people<>Earned by surviving three outbreaks. The scars stay, and so does the strength.',
				icon: techIcon(3, 2),
				chance: 1e12,//given by the third outbreak, never at random
				req: { 'plague_contagion': true },
				category: 'knowledge',
			});
			new G.Trait({
				name: 'plague_ring_dances', displayName: 'Ring dances',
				desc: '@deaths from plagues cause half as much unhappiness<>The children sing about it now. The tune is surprisingly cheerful.',
				icon: techIcon(4, 2),
				cost: { 'culture': 10 },
				chance: 50,
				req: { 'plague_contagion': true, 'oral tradition': true },
				category: 'culture',
			});
			new G.Policy({
				name: 'plague_danger', displayName: 'Disease danger',
				desc: 'Choose how dangerous plagues are in this game. Changing it is free.',
				icon: ic(2, 2),
				cost: {},
				startMode: 'normal',
				req: { 'sedentism': true },
				modes: {
					'mild': { name: 'Mild', desc: 'Outbreaks are 40% less likely, spread slower and kill 40% fewer people.' },
					'normal': { name: 'Normal', desc: 'Outbreaks are a serious threat.' },
					'deadly': { name: 'Deadly', desc: 'Outbreaks are 50% more likely, spread faster and kill 40% more people.' },
				},
				category: 'population',
			});
			new G.Policy({
				name: 'plague_quarantine', displayName: 'Plague quarantine',
				desc: 'Decide what happens when a plague strikes. It only affects your people during an outbreak.',
				icon: ic(0, 2),
				cost: { 'influence': 1 },
				startMode: 'open',
				req: { 'plague_quarantine_lore': true },
				modes: {
					'open': { name: 'Open gates', desc: 'Life goes on as usual.' },
					'watch': { name: 'Watched gates', desc: 'Plagues spread 15% slower, but people are a little unhappy during outbreaks.' },
					'lockdown': { name: 'Lockdown', desc: 'Plagues spread 35% slower, but people are very unhappy during outbreaks.' },
				},
				category: 'population',
			});
		}
	});
})();
