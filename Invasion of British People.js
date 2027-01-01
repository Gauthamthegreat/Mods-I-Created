/*
	BRITISH INVASIONS
	A NeverEnding Legacy mod. British soldiers land in year 200, and then come back again
	every 75 to 200 years. Train a militia, build watchtowers and cannons, or pay them to leave.

	It does not need any other mod, but it is made to be used with Magix.
	If you use Magix, load this file AFTER magixUtils.js and magix.js:
		magixUtils.js
		magix.js
		(your other mods, in any order)
		britishInvasion.js  (this file)

	Everything this mod adds has an id starting with brinv_.

	NOTE FOR ANYONE EDITING THIS FILE: the game saves things by their order.
	Changing numbers, icons and text is safe. Adding, removing or reordering resources, units,
	techs, traits or policies will scramble saves that already use the mod.
*/
(function () {
	/*=====================================================================================
	SETTINGS: the easy numbers to change
	=======================================================================================*/
	var FIRST_YEAR = 200;      //year of the first invasion
	var GAP_MIN = 75;          //fewest years between two invasions
	var GAP_MAX = 200;         //most years between two invasions
	var LATE_START_GAP = 25;   //if your people are already past FIRST_YEAR, the first invasion comes this many years later
	var INVASION_DAYS = 150;   //how long the soldiers stay if nobody stops them (a year has 300 days)
	var TRIBUTE_DAYS = 20;     //how long they stay when you pay tribute
	var ARMY_SIZE = 0.07;      //soldiers in the first invasion, compared to your population (0.07 = 7%)
	var ARMY_GROWTH = 0.01;    //added to ARMY_SIZE for each invasion after the first
	var ARMY_MAX = 0.15;       //ARMY_SIZE never goes above this
	var DEFENSE = {            //defense given by each one
		villager: 0.02,
		militia: 2,
		tower: 4,
		cannon: 25,
	};

	//The icons are stored inside this file, so there is no image to host separately.
	var ICONS = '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';
	function iconSheet() {
		if (window.brinvSheet) return window.brinvSheet;//this file can run more than once per session
		var url = 'data:image/png;base64,' + ICONS;
		try {
			var raw = atob(ICONS), bytes = new Uint8Array(raw.length);
			for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
			url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
		} catch (e) { }
		window.brinvSheet = url;
		return url;
	}

	G.AddData({
		name: 'British Invasions',
		author: 'Adele',
		desc: 'British soldiers land in year 200, then come back every 75 to 200 years, and you never know exactly when. Train a militia, watch the coast, build cannons, hide in the woods or pay them to go away. Works on its own or together with Magix.',
		engineVersion: 1,
		manifest: 0,
		sheets: { 'brinvSheet': iconSheet() },
		func: function () {
			//Magix's second race (elves) uses different resources, so this mod stays out of its way.
			if (G.modsByName['Elves'] || !G.dict['adult'] || !G.dict['sedentism']) return;

			var S = 'brinvSheet';
			function ic(x, y) { return [x, y, S]; }
			function techIcon(x, y) { return [x, y, S, 3, 1, S]; }
			//keeps only the requirements, costs and so on that exist in this game
			function known(list) {
				var out = {};
				for (var i in list) { if (G.dict[i] || i.indexOf('brinv_') == 0) out[i] = list[i]; }
				return out;
			}
			function amount(name) { return G.dict[name] ? G.getRes(name).amount : 0; }
			function set(name, value) { G.getRes(name).amount = value; }
			function people(n) { return B(n) + (n == 1 ? ' person' : ' people'); }
			function soldiers(n) { return B(n) + ' British ' + (n == 1 ? 'soldier' : 'soldiers'); }
			function year() { return G.year + 1; }//the game counts years from 0, but shows them from 1

			/*=====================================================================================
			THE INVASION
			=======================================================================================*/
			function working(name) {
				var n = 0;//one kind of unit can be split into several stacks
				for (var i = 0; i < G.unitsOwned.length; i++) {
					var me = G.unitsOwned[i];
					if (me.unit.name == name) n += Math.max(0, me.amount - me.idle);
				}
				return n;
			}
			function stance() {
				if (!G.has('brinv_coast_watch')) return 'fight';
				return G.checkPolicy('brinv_stance') || 'fight';
			}
			function defense() {
				var d = working('brinv_militia') * DEFENSE.militia * (G.has('brinv_drills') ? 1.5 : 1);
				d += working('brinv_watchtower') * DEFENSE.tower;
				d += working('brinv_shore_cannon') * DEFENSE.cannon;
				if (G.has('brinv_home_guard')) d *= 1.1;
				return d + amount('adult') * DEFENSE.villager;
			}
			function armyFor(population) {
				var size = Math.min(ARMY_MAX, ARMY_SIZE + ARMY_GROWTH * amount('brinv_invasions'));
				return Math.max(3, Math.ceil(population * size));
			}
			function warningYears() { return working('brinv_watchtower') >= 1 ? 5 : 1; }

			function plan() {
				var next = amount('brinv_next_year');
				if (next <= 0) set('brinv_next_year', year() < FIRST_YEAR ? FIRST_YEAR : year() + LATE_START_GAP);
				//a clock left over from an earlier game would be too far away
				else if (next > year() + Math.max(FIRST_YEAR, GAP_MAX)) set('brinv_next_year', FIRST_YEAR);
			}
			function warn() {
				var next = amount('brinv_next_year');
				if (amount('brinv_warned') == next || year() < next - warningYears()) return;
				set('brinv_warned', next);
				var left = next - year();
				G.Message({
					type: 'important',
					text: '<b>Strange sails on the horizon!</b><br>Ships flying a red, white and blue flag are heading this way. They should land in about <b>' + left + ' ' + (left == 1 ? 'year' : 'years') + '</b>, with roughly <b>' + soldiers(armyFor(amount('population'))) + '</b>. Your defense is <b>' + B(Math.floor(defense())) + '</b>.',
					icon: ic(1, 0),
				});
			}
			function land() {
				//the next invasion is decided on the day this one starts
				set('brinv_next_year', year() + GAP_MIN + Math.floor(Math.random() * (GAP_MAX - GAP_MIN + 1)));
				var population = amount('population');
				var army = Math.max(3, Math.round(armyFor(population) * (0.85 + Math.random() * 0.3)));
				set('brinv_invasions', amount('brinv_invasions') + 1);
				set('brinv_soldiers', army);
				set('brinv_army', army);
				set('brinv_killed', 0);
				set('brinv_hurt', 0);
				set('brinv_stolen', 0);
				if (stance() == 'tribute') {
					set('brinv_days', TRIBUTE_DAYS);
					loot(0.15);
					G.lose('influence', Math.ceil(amount('influence') * 0.25), 'British tribute');
					G.Message({
						type: 'bad',
						text: '<b>The British have landed!</b><br>' + soldiers(army) + ' came ashore. You paid them a tribute of ' + B(amount('brinv_stolen')) + ' goods, and they agreed to leave in peace.',
						icon: ic(4, 1),
					});
					return;
				}
				set('brinv_days', INVASION_DAYS);
				var advice = stance() == 'hide' ? 'Your people are hiding in the woods.' : 'Your people are fighting back with a defense of <b>' + B(Math.floor(defense())) + '</b>.';
				G.Message({
					type: 'bad',
					text: '<b>The British have landed!</b><br>' + soldiers(army) + ' came ashore, planted a flag and said that all of this is theirs now. ' + advice,
					icon: ic(0, 1),
				});
			}

			//takes a share of your food and building goods
			var LOOT = ['food', 'archaic building materials', 'basic building materials', 'hide', 'leather', 'pot', 'precious metal ingot', 'gems'].filter(function (name) { return G.dict[name]; });
			function loot(share, most) {
				LOOT.forEach(function (name) {
					var res = G.getRes(name);
					var n = randomFloor(Math.max(0, res.amount - (res.displayUsed ? res.used || 0 : 0)) * share);
					if (most !== undefined) n = Math.min(n, randomFloor(most));
					if (n <= 0) return;
					G.lose(name, n, 'British looting');
					set('brinv_stolen', amount('brinv_stolen') + n);
				});
			}
			//hurts or kills adults, and never more than there are
			function attack(n) {
				for (var i = 0; i < 2; i++) {
					var dies = i == 0;
					var k = Math.min(randomFloor(n * (dies ? 0.25 : 0.75)), Math.floor(amount('adult')));
					if (dies) k = Math.min(k, Math.max(0, Math.floor(amount('population')) - 10));//never wipes out a tiny tribe
					if (k <= 0) continue;
					G.lose('adult', k, 'British invasion');
					if (dies) {
						G.gain('corpse', k, 'British invasion');
						if (G.dict['died this year']) G.getRes('died this year').amount += k;
						set('brinv_killed', amount('brinv_killed') + k);
					} else {
						G.gain('wounded', k, 'British invasion');
						set('brinv_hurt', amount('brinv_hurt') + k);
					}
				}
			}
			function losses() {
				var killed = amount('brinv_killed'), hurt = amount('brinv_hurt');
				if (!killed && !hurt) return 'Nobody was hurt';
				return people(killed) + ' died and ' + people(hurt) + (hurt == 1 ? ' was' : ' were') + ' wounded';
			}
			function fightDay() {
				var army = amount('brinv_soldiers'), mode = stance();
				//paying only works before the first shot: switching later changes nothing until the next landing
				var paid = amount('brinv_army') > 0 && amount('brinv_paid') == amount('brinv_invasions');
				if (!paid) {
					var hiding = mode == 'hide';
					var d = defense() * (hiding ? 0.25 : 1);
					attack(army * 0.006 * (hiding ? 0.3 : 1) / (1 + d / army));
					loot(hiding ? 0.006 : 0.003, army * (hiding ? 3 : 1.5));
					G.gain('happiness', -amount('population') * 0.05, 'British invasion');
					army = Math.max(0, army - randomFloor(d * 0.01));
					set('brinv_soldiers', army);
					if (army <= 0) return win();
				}
				set('brinv_days', amount('brinv_days') - 1);
				if (amount('brinv_days') <= 0) leave(paid);
			}
			function win() {
				var army = amount('brinv_army'), population = amount('population');
				set('brinv_days', 0);
				set('brinv_soldiers', 0);
				set('brinv_victories', amount('brinv_victories') + 1);
				var tea = Math.ceil(army * 2);
				G.gain('brinv_tea', tea, 'British supplies');
				G.gain('culture', 10, 'victory');
				G.gain('influence', 5, 'victory');
				G.gain('happiness', population * 10, 'victory');
				G.Message({
					type: 'good',
					text: '<b>The British have been defeated!</b><br>The last of ' + soldiers(army) + ' ran back to the ships, leaving ' + B(tea) + ' British tea behind. ' + losses() + '.<br>They will be back one day.',
					icon: ic(2, 1),
				});
			}
			function leave(paid) {
				var army = amount('brinv_soldiers');
				set('brinv_days', 0);
				set('brinv_soldiers', 0);
				G.Message({
					type: paid ? 'important' : 'bad',
					text: paid
						? '<b>The British have left.</b><br>They sailed away with your tribute and said they will see you again.'
						: '<b>The British have left.</b><br>' + soldiers(army) + ' sailed home with ' + B(amount('brinv_stolen')) + ' stolen goods. ' + losses() + '.<br>They will be back one day.',
					icon: ic(1, 0),
				});
			}
			function everyDay() {
				if (!G.on) return;
				plan();
				if (amount('population') <= 0) return;//the game has not counted your people yet on the first day after loading
				if (amount('brinv_days') > 0) fightDay();
				else if (year() >= amount('brinv_next_year')) {
					land();
					if (stance() == 'tribute') set('brinv_paid', amount('brinv_invasions'));
				}
				else warn();
			}

			/*=====================================================================================
			RESOURCES
			=======================================================================================*/
			G.resCategories['brinv_british'] = {
				name: '<font color="#ff9c9c">British invasions</font>',
				base: [],
				side: [],
			};
			new G.Res({
				name: 'brinv_defense',
				displayName: 'Defense',
				desc: 'How well you can fight off a British invasion. Each [brinv_militia] adds ' + DEFENSE.militia + ', each [brinv_watchtower] adds ' + DEFENSE.tower + ' and each [brinv_shore_cannon] adds ' + DEFENSE.cannon + '. Every 50 [adult]s add 1 more.//To beat an invasion before it ends, you need about 2 defense for every 3 British soldiers. More defense means fewer people get hurt.',
				icon: ic(1, 1),
				category: 'brinv_british',
				tick: function (me) { me.amount = Math.floor(defense()); },
			});
			new G.Res({
				name: 'brinv_soldiers',
				displayName: 'British soldiers',
				desc: 'Uninvited guests in red coats. While they are here, they steal your goods and hurt your people. They go home after about half a year, or sooner if you defeat them.',
				icon: ic(0, 0),
				category: 'brinv_british',
				tick: everyDay,
			});
			new G.Res({
				name: 'brinv_tea',
				displayName: 'British tea',
				desc: 'Left behind by defeated invaders. Your people drink it little by little, which makes them [happiness,Happy].//<small>The one thing about them that everybody likes.</small>',
				icon: ic(5, 0),
				category: 'brinv_british',
				tick: function (me) {
					var cups = Math.min(me.amount, randomFloor(amount('population') * 0.005));
					if (cups <= 0) return;
					G.lose(me.name, cups, 'drinking');
					G.gain('happiness', cups * 5, 'British tea');
				},
			});
			//These remember the invasion in your save. They are never shown.
			['brinv_next_year', 'brinv_warned', 'brinv_days', 'brinv_army', 'brinv_invasions', 'brinv_victories', 'brinv_paid', 'brinv_killed', 'brinv_hurt', 'brinv_stolen'].forEach(function (name) {
				new G.Res({ name: name, displayName: 'British invasion records', desc: 'Used by the British Invasions mod.', icon: ic(0, 1), hidden: true });
			});

			/*=====================================================================================
			UNITS
			=======================================================================================*/
			new G.Unit({
				name: 'brinv_militia',
				displayName: 'Militia',
				desc: '@adds ' + DEFENSE.militia + ' [brinv_defense]@protects your people during a British invasion<>Farmers by day, soldiers when the bell rings.',
				icon: ic(2, 0),
				cost: {},
				use: known({ 'worker': 1, 'knapped tools': 1 }),
				upkeep: { 'food': 0.2 },
				effects: [],
				req: { 'brinv_militia_training': true },
				category: 'civil',
				priority: 4,
			});
			new G.Unit({
				name: 'brinv_watchtower',
				displayName: 'Coastal watchtower',
				desc: '@adds ' + DEFENSE.tower + ' [brinv_defense]@having at least one warns you 5 years before a British invasion instead of 1<>A tall tower, a big bell, and somebody with very good eyes.',
				icon: ic(3, 0),
				cost: known({ 'archaic building materials': 100 }),
				use: known({ 'worker': 1, 'land': 1 }),
				effects: [],
				req: { 'brinv_coast_watch': true },
				category: 'civil',
				priority: 4,
			});
			new G.Unit({
				name: 'brinv_shore_cannon',
				displayName: 'Shore cannon',
				desc: '@adds ' + DEFENSE.cannon + ' [brinv_defense]<>The warning shot is optional.',
				icon: ic(4, 0),
				cost: known({ 'basic building materials': 200 }),
				use: known({ 'worker': 3, 'land': 1, 'metal tools': 3 }),
				effects: [],
				req: { 'brinv_shore_cannons': true },
				category: 'civil',
				priority: 4,
			});

			/*=====================================================================================
			TECHNOLOGIES, TRAIT & POLICY
			=======================================================================================*/
			new G.Tech({
				name: 'brinv_coast_watch',
				displayName: 'Coast watch',
				category: 'tier1',
				desc: '@unlocks [brinv_watchtower]s, which warn you about invasions early@unlocks the [brinv_stance] policy<>Somebody has to keep an eye on the sea.',
				icon: techIcon(3, 0),
				cost: { 'insight': 25 },
				req: known({ 'building': true, 'sedentism': true }),
				chance: 3,
				tutorialMesg: ['tutorial', 'The British will land in year ' + FIRST_YEAR + ', and come back every ' + GAP_MIN + ' to ' + GAP_MAX + ' years after that. Build up your Defense before they arrive.', ic(1, 0)],
			});
			new G.Tech({
				name: 'brinv_militia_training',
				displayName: 'Militia training',
				category: 'tier1',
				desc: '@unlocks [brinv_militia], who defend your people during an invasion',
				icon: techIcon(2, 0),
				cost: { 'insight': 30 },
				req: known({ 'brinv_coast_watch': true, 'tool-making': true }),
				chance: 3,
			});
			new G.Tech({
				name: 'brinv_drills',
				displayName: 'Militia drills',
				category: 'upgrade',
				desc: '@[brinv_militia] add 50% more [brinv_defense]<>Left, right, left, right. No, your other left.',
				icon: techIcon(1, 1),
				cost: { 'insight': 50 },
				req: known({ 'brinv_militia_training': true, 'oral tradition': true }),
				chance: 2,
			});
			new G.Tech({
				name: 'brinv_shore_cannons',
				displayName: 'Shore cannons',
				category: 'tier1',
				desc: '@unlocks [brinv_shore_cannon]s, the strongest defense against an invasion',
				icon: techIcon(4, 0),
				cost: { 'insight': 90 },
				req: known({ 'brinv_militia_training': true, 'iron-working': true, 'construction': true }),
				chance: 2,
			});
			new G.Trait({
				name: 'brinv_home_guard',
				displayName: 'Home guard',
				desc: '@your [brinv_militia], [brinv_watchtower]s and [brinv_shore_cannon]s add 10% more [brinv_defense]<>Everyone has a plan for the next landing, and some of the plans even make sense.',
				icon: techIcon(2, 1),
				cost: { 'culture': 5 },
				chance: 40,
				req: { 'brinv_militia_training': true },
				category: 'knowledge',
			});
			new G.Policy({
				name: 'brinv_stance',
				displayName: 'When the British land',
				desc: 'Decide what your people do during a British invasion.',
				icon: ic(0, 1),
				cost: { 'influence': 1 },
				startMode: 'fight',
				req: { 'brinv_coast_watch': true },
				modes: {
					'fight': { name: 'Fight back', desc: 'Use all of your [brinv_defense] to drive the soldiers out.' },
					'hide': { name: 'Hide in the woods', desc: 'Far fewer people get hurt, but the soldiers steal twice as much and you only use a quarter of your [brinv_defense].' },
					'tribute': { name: 'Pay tribute', desc: 'When they land, give up 15% of your [food] and goods and 25% of your [influence]. Nobody gets hurt, and they leave quickly. This must be chosen before they land.' },
				},
				category: 'population',
			});
		}
	});
})();
