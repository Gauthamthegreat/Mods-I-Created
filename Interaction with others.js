/*
	NEIGHBORS & NATIONS
	A NeverEnding Legacy mod that adds six other civilizations to meet, trade with, befriend and fight.
	Works with Magix (magix-fix version), and also in the game without Magix. It needs no other add-on.

	Load it AFTER Magix:
		magixUtils.js
		magix.js
		(any of your other mods)
		neighborsAndNations.js  (this file)

	Everything this mod adds has an id starting with nations_.

	NOTE FOR ANYONE EDITING THIS FILE: the game saves things by their order.
	Changing numbers, icons and text is safe. Adding, removing or reordering civilizations, resources,
	units, unit modes, policies, policy modes, techs or traits will scramble saves that already use the mod.
*/
(function () {
	//The icons are stored inside this file, so there is no image to host separately.
	var ICONS = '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';
	function iconSheet() {
		if (window.nationsSheet) return window.nationsSheet;//this file can run more than once per session
		var url = 'data:image/png;base64,' + ICONS;
		try {
			var raw = atob(ICONS), bytes = new Uint8Array(raw.length);
			for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
			url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));//a short link keeps the page light
		} catch (e) { }
		window.nationsSheet = url;
		return url;
	}

	G.AddData({
		name: 'Neighbors & Nations',
		author: 'Adele',
		desc: 'You are not alone. Meet six other civilizations, build trade corridors and send caravans, win friends with envoys and gifts, sign alliances, and raise an army for when diplomacy fails.',
		engineVersion: 1,
		manifest: 0,
		sheets: { 'nationsSheet': iconSheet() },
		func: function () {
			//Magix's second race (elves) uses different research resources, so this mod stays out of its way.
			if (G.modsByName['Elves'] || !G.dict['gatherer'] || !G.dict['oral tradition']) return;

			var S = 'nationsSheet';
			function ic(x, y) { return [x, y, S]; }
			//backgrounds: 0 trade, 1 war, 2 diplomacy
			function techIcon(x, y, bg) { return [x, y, S, bg, 4, S]; }
			//keeps only requirements that exist, so the mod also works without Magix
			function reqs(obj) {
				var out = {};
				for (var i in obj) if (G.dict[i] || i.indexOf('nations_') == 0) out[i] = obj[i];
				return out;
			}
			function hasRes(name) { return !!G.resByName[name]; }
			function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
			var NEVER = { 'tribalism': false };//for traits that are only given by events

			/*=====================================================================================
			BALANCE: the numbers most worth tweaking
			=======================================================================================*/
			var CARAVANS_PER_CORRIDOR = 5;
			var CARAVAN_LOAD = 6;//value carried per caravan per day (1 is about one piece of food)
			var TRADE_RATE = 1.2;//value brought back for each value sent, before bonuses
			var ALLIANCE_OPINION = 70;//opinion needed to sign an alliance
			var HOSTILE_OPINION = 25;//below this, a civilization may declare war
			var RAID_OPINION = 35;//below this, a civilization may raid you
			var GRACE_YEARS = 10;//years after first contact in which a civilization will not start a war
			var TRUCE_YEARS = 15;//years of peace after a decided war
			var TRIBUTE_YEARS = 10;//years a beaten civilization pays tribute

			/*=====================================================================================
			THE CIVILIZATIONS
			temper: the opinion they drift back to (0 to 100)
			aggression: how readily they raid and declare war
			power: army size compared with your own population
			sells: how often each of their goods is loaded; anything missing from the game is skipped
			wants: what they pay 30% extra for
			=======================================================================================*/
			var CIVS = [
				{
					id: 'oruvai', name: 'Oruvai', land: 'the river valleys', icon: ic(0, 0), color: '#8fdc78',
					temper: 55, aggression: 0.2, power: 0.6, rival: 'skarn', wants: 'crafts',
					sells: ['bread', 'fruit', 'herbs', 'herb', 'vegetables', 'clay'],
					about: 'Patient farmers who measure wealth in full granaries. They dislike war, and are rarely prepared for it.',
				},
				{
					id: 'kessari', name: 'Kessari', land: 'the dune sea', icon: ic(1, 0), color: '#ffb45e',
					temper: 50, aggression: 0.3, power: 0.7, rival: 'tolmeri', wants: 'crafts',
					sells: ['salt', 'gems', 'spices', 'sand', 'basic clothes'],
					about: 'Desert merchants who know the price of everything. They would rather buy an enemy than fight one.',
				},
				{
					id: 'skarn', name: 'Skarn', land: 'the frozen north', icon: ic(2, 0), color: '#a9c4e4',
					temper: 16, aggression: 1, power: 0.9, rival: 'oruvai', wants: 'food',
					sells: ['hide', 'leather', 'log', 'bone', 'cured meat'],
					about: 'Clans of hunters and raiders with short summers and long memories. Win them over and nobody will fight harder for you.',
				},
				{
					id: 'tolmeri', name: 'Tolmeri', land: 'the scattered isles', icon: ic(3, 0), color: '#7fc4ff',
					temper: 46, aggression: 0.4, power: 0.8, rival: 'kessari', wants: 'materials',
					sells: ['cured seafood', 'lumber', 'pot', 'salt'],
					about: 'Sailors and shipwrights who always need more timber and always have a story to trade for it.',
				},
				{
					id: 'vashkan', name: 'Vashkan', land: 'the iron plains', icon: ic(4, 0), color: '#ff8d7d',
					temper: 28, aggression: 0.8, power: 1.5, rival: 'ilunai', wants: 'luxuries',
					sells: ['cut stone', 'brick', 'hard metal ingot', 'stone tools'],
					about: 'A proud empire with the largest army in the known world. They respect strength, gold, and very little else.',
				},
				{
					id: 'ilunai', name: 'Ilunai', land: 'the high peaks', icon: ic(5, 0), color: '#cda6ff',
					temper: 52, aggression: 0.1, power: 0.5, rival: 'vashkan', wants: 'food',
					sells: ['marble', 'limestone', 'paper', 'statuette', 'insight'],
					about: 'Mountain scholars who watch the stars and write everything down. Their caravans carry ideas as well as marble.',
				},
			];
			var byId = {};
			CIVS.forEach(function (c) {
				c.opinion = 'nations_' + c.id;
				c.contact = 'nations_contact_' + c.id;
				c.policy = 'nations_stance_' + c.id;
				c.state = c.opinion + '_state';
				c.might = c.opinion + '_might';
				c.war = c.opinion + '_war';
				c.truce = c.opinion + '_truce';
				c.tribute = c.opinion + '_tribute';
				c.sworn = c.opinion + '_sworn';//1 if the truce was sworn after a war
				c.label = '<b style="color:' + c.color + ';">' + c.name + '</b>';
				c.sells = c.sells.filter(hasRes);
				byId[c.id] = c;
			});
			var UNMET = 0, PEACE = 1, WAR = 2, ALLY = 3;

			//what goods are worth in trade (one piece of ordinary food is worth 1)
			var VALUE = {
				'bread': 1.5, 'fruit': 1, 'herbs': 0.8, 'herb': 0.8, 'vegetables': 1, 'clay': 1.5, 'salt': 4, 'gems': 15, 'spices': 15, 'sand': 1.5,
				'basic clothes': 10, 'hide': 4, 'leather': 8, 'log': 3, 'bone': 1.5, 'cured meat': 2, 'cured seafood': 2, 'lumber': 2, 'pot': 6,
				'cut stone': 6, 'brick': 5, 'hard metal ingot': 15, 'stone tools': 5, 'marble': 18, 'limestone': 2, 'paper': 6, 'statuette': 6, 'insight': 40,
				'stone': 1, 'stick': 0.6, 'basket': 5, 'knapped tools': 2, 'primitive clothes': 4, 'precious metal ingot': 25, 'gold block': 200, 'gem block': 120,
			};
			var CARGO = {
				'food': { name: 'Food', icon: [3, 6], goods: ['food'], desc: '[food]. Caravans always leave your people enough to eat for a while' },
				'materials': { name: 'Building materials', icon: [2, 7], goods: ['stone', 'stick', 'limestone', 'clay', 'log', 'lumber', 'cut stone', 'brick'], desc: '[stone], [stick]s, [limestone], [clay], [log]s, [lumber], [cut stone] and [brick]s' },
				'crafts': { name: 'Crafted goods', icon: [13, 5], goods: ['pot', 'basket', 'statuette', 'knapped tools', 'stone tools', 'primitive clothes', 'basic clothes', 'leather'], desc: '[pot]s, [basket]s, [statuette]s, [leather], and any tools and clothes your people are not using' },
				'luxuries': { name: 'Luxuries', icon: [7, 9], goods: ['gems', 'marble', 'precious metal ingot', 'gold block', 'gem block'], desc: '[gems], [marble], [precious metal ingot]s, [gold block]s and [gem block]s' },
			};
			for (var cg in CARGO) CARGO[cg].goods = CARGO[cg].goods.filter(hasRes);

			/*=====================================================================================
			HELPERS
			=======================================================================================*/
			function amt(name) { return G.getRes(name).amount; }
			function set(name, value) { G.getRes(name).amount = value; }
			function people() { return Math.max(0, amt('population')); }
			function happy(perPerson, why) { G.gain('happiness', people() * perPerson, why); }
			function owns(trait) { return G.traitsOwnedNames.indexOf(trait) != -1; }//up to date even within a day, unlike Magix's G.has
			function met() { return CIVS.filter(function (c) { return amt(c.state) != UNMET; }); }
			function inState(s) { return CIVS.filter(function (c) { return amt(c.state) == s; }); }
			function rivalOf(c) { return byId[c.rival]; }
			function inTrial() { return !!G.dict['trial'] && G.has('trial'); }//Magix's trials are hard enough already
			function changeOpinion(c, by) {
				if (amt(c.state) == UNMET) return;
				set(c.opinion, clamp(amt(c.opinion) + by, 1, 100));
			}
			function setStance(c, mode) {
				var p = G.getPolicy(c.policy);
				if (p.visible) p.mode = p.modes[mode];
			}
			function setting(name) {//mode of one of this mod's general policies
				var p = G.getPolicy(name);
				return p.visible && p.mode ? p.mode.id : 0;
			}
			function say(type, text, icon) { G.Message({ type: type, text: text, icon: icon }); }
			//runs func(unit stack, number of active units) for every stack of a unit
			function eachUnit(name, func) {
				for (var i = 0; i < G.unitsOwned.length; i++) {
					var u = G.unitsOwned[i];
					if (u.unit.name == name) func(u, Math.max(0, u.amount - u.idle));
				}
			}
			function countUnit(name, mode) {
				var n = 0;
				eachUnit(name, function (u, active) { if (!mode || (u.mode && u.mode.id == mode)) n += active; });
				return n;
			}
			//how much of a resource is free to give away
			function free(name) {
				var r = G.getRes(name);
				return Math.max(0, r.amount - (r.displayUsed ? r.used : 0));
			}
			//hands you goods from a civilization, worth a given value
			function giveGoods(c, value, why) {
				var goods = c.sells.filter(function (g) { return g != 'insight'; });
				for (var i in goods) G.gain(goods[i], value / goods.length / VALUE[goods[i]], why);
			}
			//removes a share of your food and materials
			function loseGoods(share, why) {
				var list = ['food', 'archaic building materials', 'basic building materials', 'misc materials'];
				for (var i in list) G.lose(list[i], amt(list[i]) * share, why);
			}
			//hurts some adults: a third die, the others are wounded
			function casualties(n, why) {
				var lost = G.lose('adult', randomFloor(n), why);
				var dead = randomFloor(lost * 0.35);
				G.gain('wounded', lost - dead, why);
				G.gain('corpse', dead, why);
				return lost;
			}

			/*=====================================================================================
			MILITARY STRENGTH
			=======================================================================================*/
			var ARMS = { 'spears': 1, 'bows': 1.4, 'metal': 3 };
			function strength() {
				var army = 0;
				eachUnit('nations_warrior', function (u, active) { army += active * (ARMS[u.mode.id] || 0); });
				var drill = 1 + Math.min(0.5, countUnit('nations_barracks') * 0.03);
				if (G.has('nations_war_academy')) drill += 0.3;
				if (G.has('nations_martial_tradition')) drill += 0.1;
				if (G.has('nations_victorious')) drill += 0.15;
				army *= drill;
				var home = people() * 0.015 + countUnit('nations_watchtower') * 4 * (G.has('nations_fortification') ? 1.6 : 1);
				if (G.dict['guard'] && G.dict['guard'].type == 'unit') home += countUnit('guard');//Magix's guards defend too
				return { army: army, home: home, siege: countUnit('nations_siege_engine') * 10 };
			}
			function mightTarget(c) { return (12 + people() * 0.05) * c.power; }
			function strengthWord(c) {
				var s = strength(), ratio = amt(c.might) / Math.max(1, s.army + s.home);
				return ratio < 0.5 ? 'much weaker than yours' : ratio < 0.85 ? 'weaker than yours' : ratio < 1.2 ? 'about as strong as yours' : ratio < 2 ? 'stronger than yours' : 'much stronger than yours';
			}

			/*=====================================================================================
			TRADE
			=======================================================================================*/
			//how many caravans each open corridor can take
			var routes = { tick: -1, by: {}, total: 0, busy: 0, open: 0 };
			function getRoutes() {
				if (routes.tick == G.tick) return routes;
				var out = { tick: G.tick, by: {}, total: 0, busy: 0, open: 0 };
				var size = CARAVANS_PER_CORRIDOR * (G.has('nations_paved_corridors') ? 1.6 : 1);
				eachUnit('nations_corridor', function (u, active) {
					var c = u.mode && byId[u.mode.id];
					if (!c || active <= 0) return;
					var state = amt(c.state);
					if (state != PEACE && state != ALLY) return;
					if (!out.by[c.id]) { out.by[c.id] = 0; out.open++; }
					out.by[c.id] += active * size;
					out.total += active * size;
				});
				var caravans = 0;
				eachUnit('nations_caravan', function (u, active) { if (u.mode && CARGO[u.mode.id]) caravans += active; });
				out.caravans = caravans;
				out.busy = Math.min(caravans, out.total);
				routes = out;
				return out;
			}
			function tradeRate(c, cargo) {
				var bonus = 1;
				if (c.wants == cargo) bonus += 0.3;
				if (amt(c.state) == ALLY) bonus += G.has('nations_trade_league') ? 0.5 : 0.25;
				if (G.has('nations_paved_corridors')) bonus += 0.25;
				if (G.has('nations_caravanserais')) bonus += 0.3;
				if (G.has('nations_merchant_spirit')) bonus += 0.1;
				if (G.has('nations_crossroads')) bonus += 0.2;
				return TRADE_RATE * (0.7 + amt(c.opinion) * 0.008) * bonus;
			}
			//takes goods worth up to a value, and returns the value taken
			function loadCargo(cargo, value) {
				if (cargo == 'food') {
					var spare = amt('food') - people() * 3 - 50;
					return spare <= 0 ? 0 : G.lose('food', Math.min(spare, value), 'trade');
				}
				var stock = [], total = 0, goods = CARGO[cargo].goods;
				for (var i in goods) {
					var n = Math.max(0, free(goods[i]) * 0.9 - 20);//always keep some
					stock.push(n);
					total += n * VALUE[goods[i]];
				}
				if (total <= 0) return 0;
				var share = Math.min(1, value / total), sent = 0;
				for (var j in goods) if (stock[j] > 0) sent += G.lose(goods[j], stock[j] * share, 'trade') * VALUE[goods[j]];
				return sent;
			}
			function caravanTrade(me) {
				var cargo = me.mode && me.mode.id, r = getRoutes(), active = me.amount - me.idle;
				if (!CARGO[cargo] || r.total <= 0 || active <= 0) return;
				var working = active * Math.min(1, r.total / r.caravans);
				var sent = loadCargo(cargo, working * CARAVAN_LOAD);
				if (sent <= 0) return;
				for (var id in r.by) {
					var c = byId[id], back = sent * (r.by[id] / r.total) * tradeRate(c, cargo);
					for (var i in c.sells) G.gain(c.sells[i], back / c.sells.length / VALUE[c.sells[i]], 'trade');
				}
			}

			/*=====================================================================================
			DIPLOMACY
			=======================================================================================*/
			function meet(c) {
				set(c.state, PEACE);
				set(c.opinion, clamp(c.temper + Math.random() * 16 - 8, 5, 95));
				set(c.might, Math.max(5, mightTarget(c) * 0.9));
				set(c.war, 0);
				set(c.tribute, 0);
				set(c.truce, G.year + GRACE_YEARS);
				if (!owns(c.contact)) {
					G.gainTrait(G.getTrait(c.contact));
					G.getTrait(c.contact).yearOfObtainment = G.year;
				}
				say('important', 'Strangers have arrived from ' + c.land + '. They call themselves the ' + c.label + '. ' + c.about + '<br>You can decide how to treat them in the <b>Policies</b> tab.', c.icon);
			}
			function startWar(c, byThem) {
				var wasAlly = amt(c.state) == ALLY;
				set(c.state, WAR);
				set(c.war, 50);
				set(c.tribute, 0);
				set(c.truce, 0);
				set(c.sworn, 0);
				set(c.opinion, Math.min(amt(c.opinion), 15));
				setStance(c, 'war');
				if (byThem) {
					say('bad', 'The ' + c.label + ' have <b>declared war</b> on you! Their army is ' + strengthWord(c) + '. Train warriors and build watchtowers, or ask for peace in the Policies tab.', ic(2, 2));
				} else {
					happy(-3, 'declaring war');
					say('important', 'You have <b>declared war</b> on the ' + c.label + '. Their army is ' + strengthWord(c) + '. All trade with them has stopped.', ic(2, 2));
					CIVS.forEach(function (o) { if (o != c && o.id != c.rival) changeOpinion(o, wasAlly ? -15 : -4); });
					if (wasAlly) say('bad', 'The other nations are shocked that you turned on an ally, and trust you less.', ic(0, 3));
				}
				changeOpinion(rivalOf(c), 12);
			}
			function endWar(c, opinion, years) {
				set(c.state, PEACE);
				set(c.war, 0);
				set(c.opinion, opinion);
				set(c.truce, G.year + years);
				set(c.sworn, 1);
				setStance(c, 'peace');
			}
			function winWar(c) {
				endWar(c, 30, TRUCE_YEARS);
				set(c.tribute, G.year + TRIBUTE_YEARS);
				set(c.might, amt(c.might) * 0.5);
				set('nations_wars_won', amt('nations_wars_won') + 1);
				giveGoods(c, 200 + people() * 8, 'spoils of war');
				G.gain('influence', 10, 'victory');
				G.gain('culture', 10, 'victory');
				happy(8, 'victory');
				say('good', 'The ' + c.label + ' have surrendered. <b>You have won the war!</b> Your warriors bring home the spoils, and they will pay you tribute for ' + TRIBUTE_YEARS + ' years.', ic(4, 3));
				if (amt('nations_wars_won') >= 3) award('nations_victorious');
			}
			function loseWar(c) {
				endWar(c, 35, TRUCE_YEARS);
				loseGoods(0.12, 'plunder');
				casualties(people() * 0.01, 'war');
				happy(-10, 'defeat');
				say('bad', 'The ' + c.label + ' have broken through your defenses. <b>You have lost the war.</b> They plunder your stores and leave, and a truce will hold for ' + TRUCE_YEARS + ' years.', ic(4, 4));
			}
			function askForPeace(c) {
				var progress = amt(c.war);
				if (progress >= 50) {
					say('important', 'The ' + c.label + ' accept your offer of peace. Both sides go home.', ic(3, 3));
				} else {
					var share = 0.02 + (50 - progress) * 0.0015;
					loseGoods(share, 'reparations');
					say('important', 'The ' + c.label + ' accept peace, but demand reparations. You hand over ' + Math.round(share * 100) + '% of your food and materials.', ic(3, 3));
				}
				endWar(c, 30, 10);
			}
			function award(trait) {
				if (owns(trait)) return;
				var t = G.getTrait(trait);
				G.gainTrait(t);
				t.yearOfObtainment = G.year;
				say('good', 'Your people have earned the trait <b>' + t.displayName + '</b>.', t.icon);
			}
			//reads what you picked in the Policies tab and turns it into peace, alliances and wars
			function followStance(c) {
				var stance = setting(c.policy), state = amt(c.state);
				if (!stance) return;
				if (stance == 'war' && state != WAR) {
					if (state == PEACE && amt(c.truce) > G.year && amt(c.sworn)) {//the grace period after first contact does not bind you, only a real truce does
						setStance(c, 'peace');
						say('important', 'You have sworn a truce with the ' + c.label + '. It holds until year ' + (amt(c.truce) + 1) + '.', ic(0, 3));
					} else startWar(c, false);
				}
				else if (stance != 'war' && state == WAR) askForPeace(c);
				else if (stance == 'alliance' && state == PEACE) {
					if (amt(c.opinion) >= ALLIANCE_OPINION) {
						set(c.state, ALLY);
						changeOpinion(c, 5);
						changeOpinion(rivalOf(c), -15);
						happy(3, 'new alliance');
						say('good', 'The ' + c.label + ' have signed an <b>alliance</b> with you! They will send warriors and food when you need them.' + (amt(rivalOf(c).state) ? ' Their old rivals, the ' + rivalOf(c).label + ', are not pleased.' : ''), ic(0, 3));
						if (inState(ALLY).length >= 3) award('nations_peacemakers');
					} else {
						setStance(c, 'peace');
						say('important', 'The ' + c.label + ' politely decline an alliance. Their opinion of you is ' + Math.round(amt(c.opinion)) + ', and it must be at least ' + ALLIANCE_OPINION + '. Try gifts, trade and envoys.', c.icon);
					}
				}
				else if (stance == 'peace' && state == ALLY) {
					set(c.state, PEACE);
					changeOpinion(c, -20);
					say('important', 'You have ended your alliance with the ' + c.label + '.', c.icon);
				}
			}

			/*=====================================================================================
			EVERY MONTH (30 days) AND EVERY YEAR
			=======================================================================================*/
			function fightWar(c, wars) {
				var s = strength(), orders = setting('nations_army_orders') || 'balanced';
				var power = orders == 'defend' ? (s.army + s.home) * 1.25 : orders == 'attack' ? (s.army + s.siege) * 1.25 : s.army + s.siege + s.home * 0.5;
				power /= wars;
				inState(ALLY).forEach(function (a) { power += amt(a.might) * 0.35 / wars; });
				var ratio = clamp(power / Math.max(1, amt(c.might)), 0.05, 20);
				var swing = clamp(7 * Math.log(ratio), -9, 9) + Math.random() * 6 - 3;
				if (orders == 'defend') swing = swing > 0 ? swing * 0.4 : swing * 0.8;
				set(c.war, clamp(amt(c.war) + swing, 0, 100));
				set(c.might, Math.max(3, amt(c.might) * (1 - 0.02 * Math.min(2, ratio))));

				//losses on your side
				var rate = clamp(0.03 / Math.pow(ratio, 0.7), 0.005, 0.08) * (orders == 'defend' ? 0.6 : orders == 'attack' ? 1.5 : 1) / wars;
				var fell = 0;
				eachUnit('nations_warrior', function (u, active) {
					var n = Math.min(active, randomFloor(active * rate));
					if (n <= 0) return;
					fell += n;
					for (var i in u.mode.use) G.lose(i, n * 0.5, 'war');
					G.killUnit(u, n);
				});
				if (fell > 0) casualties(fell, 'war');
				if (ratio < 0.7 && orders != 'defend') casualties(people() * 0.001, 'war');
				happy(-1.5, 'war');

				if (amt(c.war) >= 100) winWar(c);
				else if (amt(c.war) <= 0) loseWar(c);
				else if (amt(c.war) > 35 && amt(c.war) < 65 && Math.random() < 0.02) {
					endWar(c, 30, 10);
					say('important', 'Neither side can win the war with the ' + c.label + ', and nobody remembers how it started. Both armies go home.', ic(3, 3));
				}
			}
			function raid(c) {
				var s = strength(), defense = s.army + s.home, party = Math.max(3, amt(c.might) * 0.3);
				if (Math.random() < defense / (defense + party)) {
					say('good', 'Raiders from the ' + c.label + ' were spotted and chased away.', ic(5, 4));
				} else {
					var stolen = G.lose('food', Math.min(amt('food') * 0.06, party * 15), 'raid');
					casualties(Math.min(people() * 0.005, party * 0.1), 'raid');
					happy(-1, 'raid');
					say('bad', 'Raiders from the ' + c.label + ' attacked at night and stole <b>' + B(stolen) + '</b> food. Warriors and watchtowers help stop raids.', ic(4, 4));
				}
			}
			function everyMonth() {
				var list = met(), unmet = CIVS.length - list.length;
				//first contact
				if (unmet > 0 && G.has('nations_first_contact')) {
					var chance = list.length == 0 ? 0.5 : Math.min(0.35, 0.03 + countUnit('nations_envoy', 'seek') * 0.03);
					if (Math.random() < chance) {
						meet(choose(CIVS.filter(function (c) { return amt(c.state) == UNMET; })));
						list = met();
					}
				}
				if (list.length == 0) return;

				var wars = inState(WAR), friends = list.length - wars.length;
				var goodwill = friends > 0 ? 2 * (1 - Math.exp(-countUnit('nations_envoy', 'goodwill') / (4 * friends))) : 0;
				var embassies = Math.min(5, countUnit('nations_embassy')), r = getRoutes(), canRaid = !inTrial() && people() >= 30;

				list.forEach(function (c) {
					var state = amt(c.state);
					//armies recover slowly
					set(c.might, amt(c.might) + (mightTarget(c) - amt(c.might)) * (state == WAR ? 0.01 : 0.04));
					if (state == WAR) { fightWar(c, wars.length); return; }

					//opinion
					var home = c.temper + embassies * 4 + (G.has('nations_peacemakers') ? 10 : 0);
					var change = (home - amt(c.opinion)) * 0.012 + goodwill;
					if (r.by[c.id] && r.busy > 0) change += 0.6;
					if (state == ALLY) change += 0.5;
					if (amt(rivalOf(c).state) == ALLY) change -= 2;//being friends with both sides takes real effort
					if (setting(c.policy) == 'gifts') {
						var gift = 10 + people() * 0.25;
						if (amt('food') > gift + people()) { G.lose('food', gift, 'gifts'); change += 1.5; }
					}
					changeOpinion(c, change);

					if (state == ALLY && amt(c.opinion) < 45) {
						set(c.state, PEACE);
						setStance(c, 'peace');
						say('bad', 'The ' + c.label + ' have lost faith in you and <b>ended the alliance</b>.', c.icon);
					}
					if (amt(c.tribute) > G.year) giveGoods(c, 20 + people() * 0.4, 'tribute');
					if (canRaid && state == PEACE && amt(c.opinion) < RAID_OPINION && amt(c.tribute) <= G.year && Math.random() < 0.05 * c.aggression) raid(c);
				});

				//trouble on the road
				if (r.busy >= 2 && Math.random() < 0.025) {
					var s = strength(), escort = (s.army + s.home) / (s.army + s.home + 10 + r.busy);
					if (Math.random() > escort) {
						var robbed = Math.max(1, Math.round(r.busy * 0.1)), left = robbed;
						eachUnit('nations_caravan', function (u, active) {
							var n = Math.min(left, active);
							if (n > 0) { G.killUnit(u, n); left -= n; }
						});
						casualties(robbed, 'bandits');
						say('bad', 'Bandits attacked a trade corridor. <b>' + B(robbed) + '</b> ' + (robbed == 1 ? 'caravan was' : 'caravans were') + ' lost.', ic(1, 1));
					}
				}
				if (r.open >= CIVS.length) award('nations_crossroads');
			}
			function everyYear() {
				var s = strength(), defense = s.army + s.home;
				if (people() < 30) return;
				//angry neighbors may declare war, but never two in the same year
				if (!inTrial()) {
					var angry = inState(PEACE).filter(function (c) {
						var bold = clamp(amt(c.might) / (defense + 1), 0.2, 1.5);
						return amt(c.opinion) < HOSTILE_OPINION && amt(c.truce) <= G.year && Math.random() < 0.35 * c.aggression * bold;
					});
					if (angry.length > 0) startWar(choose(angry), true);
				}
				//allies send food when you are starving
				var allies = inState(ALLY);
				if (allies.length > 0 && amt('food') < people()) {
					var helper = choose(allies), food = ['bread', 'cured meat', 'fruit'].filter(hasRes)[0];
					G.gain(food, 50 + people() * 3, 'help from allies');
					say('good', 'The ' + helper.label + ' heard that your stores are empty, and have sent wagons full of food.', ic(6, 4));
				}
				//the other civilizations fight each other too
				var list = met().filter(function (c) { return amt(c.state) != WAR && c.id < c.rival && amt(rivalOf(c).state) != WAR && amt(rivalOf(c).state) != UNMET; });
				if (list.length > 0 && Math.random() < 0.1) {
					var a = choose(list), b = rivalOf(a);
					set(a.might, amt(a.might) * 0.8);
					set(b.might, amt(b.might) * 0.8);
					var ally = amt(a.state) == ALLY ? a : b;
					if (amt(a.state) == amt(b.state)) {
						say('normal', 'Travelers say that the ' + a.label + ' and the ' + b.label + ' are fighting over a border again. Both will be weaker for a while.', ic(2, 2));
					} else answerCall(ally, rivalOf(ally));
				}
			}
			//an ally was attacked by its rival
			function answerCall(ally, foe) {
				var answer = setting('nations_call_to_arms') || 'supplies', cost = 20 + people(), start = 'Your allies, the ' + ally.label + ', were attacked by the ' + foe.label + ' and call for help. ';
				if (answer == 'join' && !(amt(foe.sworn) && amt(foe.truce) > G.year)) {
					changeOpinion(ally, 15);
					say('important', start + 'You march to join them.', ic(7, 3));
					startWar(foe, false);
				} else if (answer != 'stay' && amt('food') > cost + people()) {
					G.lose('food', cost, 'supplies for allies');
					changeOpinion(ally, 6);
					changeOpinion(foe, -5);
					say('important', start + 'You send them <b>' + B(cost) + '</b> food, and they are grateful.', ic(6, 4));
				} else {
					changeOpinion(ally, -15);
					say('bad', start + (answer == 'stay' ? 'You stay out of it' : 'You have nothing to send') + ', and they will remember that.', ic(7, 3));
				}
			}

			/*=====================================================================================
			RESOURCES
			=======================================================================================*/
			G.resCategories['nations'] = {
				name: '<font color="#f2c53d">Neighbors & Nations</font>',
				base: [],
				side: [],
			};
			//this hidden resource runs the whole mod once per day
			new G.Res({
				name: 'nations_wars_won',
				displayName: 'Wars won',
				hidden: true,
				tick: function () {
					if (people() <= 0) return;
					CIVS.forEach(function (c) {
						if (amt(c.state) == UNMET) { if (G.has(c.contact)) meet(c); }
						else followStance(c);
					});
					if (G.day % 30 == 3) everyMonth();
					if (G.day == 13) everyYear();
				},
			});
			function wantsText(c) { return CARGO[c.wants].name.toLowerCase(); }
			function opinionWord(n) {
				return n < HOSTILE_OPINION ? ['Hostile', '#f66'] : n < RAID_OPINION ? ['Unfriendly', '#fa7'] : n < 55 ? ['Neutral', '#ddd'] : n < ALLIANCE_OPINION ? ['Friendly', '#be8'] : ['Trusting', '#6e6'];
			}
			CIVS.forEach(function (c) {
				new G.Res({
					name: c.opinion,
					displayName: 'The ' + c.name,
					desc: c.about,
					icon: c.icon,
					fractional: true,
					category: 'nations',
					getDisplayAmount: function () {
						var state = amt(c.state), n = Math.round(amt(c.opinion)), w = opinionWord(n);
						if (state == WAR) return '<span style="color:#f55;">War ' + Math.round(amt(c.war)) + '%</span>';
						if (state == ALLY) return '<span style="color:#7cf;">Ally ' + n + '</span>';
						return '<span style="color:' + w[1] + ';">' + n + '</span>';
					},
					tick: function (me) {
						var state = amt(c.state);
						if (state == UNMET) return;
						var str = c.about + '<>';
						if (state == WAR) str += '<b>You are at war.</b> The war is at <b>' + Math.round(amt(c.war)) + '%</b>. At 100% you win, and at 0% you lose.';
						else str += 'Their opinion of you is <b>' + Math.round(amt(c.opinion)) + '</b> out of 100 (' + opinionWord(amt(c.opinion))[0].toLowerCase() + ')' + (state == ALLY ? ', and they are your <b>allies</b>.' : '.');
						str += '@their army is ' + strengthWord(c) + ' (' + B(Math.round(amt(c.might))) + ')';
						if (state != WAR) {
							if (amt(c.opinion) < RAID_OPINION) str += '@<b>they may raid you' + (amt(c.opinion) < HOSTILE_OPINION && amt(c.truce) <= G.year ? ', or even declare war' : '') + '</b>';
							if (amt(c.tribute) > G.year) str += '@they pay you tribute until year ' + (amt(c.tribute) + 1);
							if (amt(c.truce) > G.year) str += '@they will not start a war before year ' + (amt(c.truce) + 1);
							str += getRoutes().by[c.id] ? '@a trade corridor is open' : '@no trade corridor is open';
						}
						str += '@they sell ' + c.sells.map(function (g) { return '[' + g + ']'; }).join(', ') + '@they pay extra for ' + wantsText(c) + '@their rivals are the ' + (amt(rivalOf(c).state) == UNMET ? 'people of ' + rivalOf(c).land : rivalOf(c).name);
						me.desc = str + '<>Change how you treat them in the <b>Policies</b> tab.';
					},
				});
			});
			new G.Res({
				name: 'nations_strength',
				displayName: 'Military strength',
				desc: 'The first number is your army, which you send to fight. The second is your defense: your army plus [nations_watchtower]s, and everyone who would pick up a stick to protect their home.',
				icon: ic(2, 2),
				category: 'nations',
				getDisplayAmount: function () { var s = strength(); return B(Math.round(s.army + s.siege)) + ' / ' + B(Math.round(s.army + s.home)); },
				tick: function (me) { var s = strength(); me.amount = G.has('nations_standing_army') || met().length > 0 ? Math.ceil(s.army + s.home) : 0; },
			});
			new G.Res({
				name: 'nations_trade',
				displayName: 'Busy caravans',
				desc: 'The first number is how many [nations_caravan]s are trading. The second is how many your open [nations_corridor]s can take. Extra caravans wait at home.',
				icon: ic(3, 2),
				category: 'nations',
				getDisplayAmount: function () { var r = getRoutes(); return B(Math.floor(r.busy)) + ' / ' + B(Math.floor(r.total)); },
				tick: function (me) { me.amount = Math.ceil(getRoutes().total); },
			});
			//hidden numbers, stored as resources so that the game saves them
			CIVS.forEach(function (c) {
				[c.state, c.might, c.war, c.truce, c.tribute, c.sworn].forEach(function (name) {
					new G.Res({ name: name, hidden: true, fractional: true });
				});
			});

			/*=====================================================================================
			UNITS
			=======================================================================================*/
			G.unitCategories.push(
				{ id: 'nations_trade', name: '<font color="#f2c53d">Trade & Diplomacy</font>' },
				{ id: 'nations_army', name: '<font color="#ff8d7d">Warfare</font>' }
			);
			function active(mode) { var r = {}; r[mode] = true; return r; }

			new G.Unit({
				name: 'nations_envoy',
				displayName: 'Envoy',
				desc: '@can search for civilizations you have not met yet@can win the goodwill of all the ones you know<>Speaks four languages, and knows when to say nothing in any of them.',
				icon: ic(0, 2),
				cost: { 'food': 50 },
				use: { 'worker': 1 },
				upkeep: { 'food': 0.3 },
				gizmos: true,
				modes: {
					'goodwill': { name: 'Win goodwill', icon: ic(6, 0), desc: 'Slowly improve the opinion of every civilization you are not at war with. The more of them you know, the more envoys it takes.' },
					'seek': { name: 'Seek new civilizations', icon: ic(7, 0), desc: 'Each envoy makes it more likely that you meet someone new, until you have met all ' + CIVS.length + ' civilizations.' },
				},
				effects: [],
				req: { 'nations_first_contact': true },
				category: 'nations_trade',
				priority: 3,
			});
			var corridorModes = { 'off': G.MODE_OFF };
			CIVS.forEach(function (c) {
				corridorModes[c.id] = { name: 'To the ' + c.name, icon: c.icon, desc: 'Open a corridor to ' + c.land + '. The ' + c.name + ' sell ' + c.sells.map(function (g) { return '[' + g + ']'; }).join(', ') + ', and pay 30% extra for ' + wantsText(c) + '.', req: active(c.contact) };
			});
			new G.Unit({
				name: 'nations_corridor',
				displayName: 'Trade corridor',
				desc: '@opens a guarded route to a civilization of your choice@each one has room for ' + CARAVANS_PER_CORRIDOR + ' [nations_caravan]s@trading slowly improves their opinion of you@closes during a war<>Wells, waystones and a few honest innkeepers, all the way to the border and beyond.',
				icon: ic(0, 1),
				cost: { 'archaic building materials': 100 },
				use: { 'worker': 1, 'land': 1 },
				gizmos: true,
				modes: corridorModes,
				effects: [],
				req: { 'nations_trade_corridors': true },
				category: 'nations_trade',
				priority: 4,
			});
			var cargoModes = { 'off': G.MODE_OFF };
			for (var g in CARGO) cargoModes[g] = { name: 'Sell ' + CARGO[g].name.toLowerCase(), icon: CARGO[g].icon, desc: 'Sell ' + CARGO[g].desc + '. ' + CIVS.filter(function (c) { return c.wants == g; }).map(function (c) { return 'The ' + c.name; }).join(' and ') + ' pay 30% extra for these.' };
			new G.Unit({
				name: 'nations_caravan',
				displayName: 'Caravan',
				desc: '@carries your goods along open [nations_corridor]s and returns with foreign ones@the more a civilization likes you, the more it pays@is shared between all of your open corridors<>The camel is in charge. Everyone else just walks next to it.',
				icon: ic(1, 1),
				cost: { 'food': 50, 'archaic building materials': 20 },
				use: { 'worker': 2 },
				upkeep: { 'food': 0.4 },
				gizmos: true,
				modes: cargoModes,
				effects: [{ type: 'function', func: caravanTrade }],
				req: { 'nations_trade_corridors': true },
				category: 'nations_trade',
				priority: 4,
			});
			new G.Unit({
				name: 'nations_embassy',
				displayName: 'Embassy',
				desc: '@makes every civilization friendlier to you in the long run (up to 5 embassies count)@generates a little [influence]<>Very good food, very careful conversation.',
				icon: ic(1, 2),
				cost: { 'basic building materials': 200 },
				use: { 'worker': 2, 'land': 1 },
				effects: [{ type: 'gather', what: { 'influence': 0.03 } }],
				req: { 'nations_diplomacy': true },
				category: 'nations_trade',
				priority: 3,
			});

			var METAL = hasRes('metal weapons') ? 'metal weapons' : 'metal tools', metalUse = {};
			metalUse[METAL] = 1;
			new G.Unit({
				name: 'nations_warrior',
				displayName: 'Warrior',
				desc: '@adds to your [nations_strength]@protects you from raids, bandits and invasions@some will be hurt or killed during wars, and are replaced while you have the people and weapons for it<>Hopes to spend the whole war leaning on a spear.',
				icon: ic(2, 1),
				cost: { 'food': 30 },
				use: { 'worker': 1 },
				upkeep: { 'food': 0.2 },
				gizmos: true,
				modes: {
					'spears': { name: 'Spears', icon: ic(2, 1), desc: 'Fight with [stone weapons]. Strength <b>' + ARMS['spears'] + '</b>.', use: { 'stone weapons': 1 } },
					'bows': { name: 'Bows', icon: ic(3, 1), desc: 'Fight with [bow]s. Strength <b>' + ARMS['bows'] + '</b>.', use: { 'bow': 1 }, req: { 'bows': true } },
					'metal': { name: 'Metal arms', icon: ic(4, 1), desc: 'Fight with [' + METAL + ']. Strength <b>' + ARMS['metal'] + '</b>.', use: metalUse, req: { 'nations_metal_arms': true } },
				},
				effects: [],
				req: { 'nations_standing_army': true },
				category: 'nations_army',
				priority: 5,
			});
			new G.Unit({
				name: 'nations_watchtower',
				displayName: 'Watchtower',
				desc: '@adds 4 to your defense@helps stop raids and bandits<>The view is lovely. The stairs are not.',
				icon: ic(5, 1),
				cost: { 'archaic building materials': 120 },
				use: { 'worker': 1, 'land': 1 },
				effects: [],
				req: { 'nations_standing_army': true },
				category: 'nations_army',
				priority: 5,
			});
			new G.Unit({
				name: 'nations_barracks',
				displayName: 'Barracks',
				desc: '@makes all [nations_warrior]s 3% stronger, up to 50%<>Up before the sun, and complaining about it.',
				icon: ic(6, 1),
				cost: { 'basic building materials': 100 },
				use: { 'worker': 2, 'land': 1 },
				effects: [],
				req: { 'nations_fortification': true },
				category: 'nations_army',
				priority: 4,
			});
			new G.Unit({
				name: 'nations_siege_engine',
				displayName: 'Siege engine',
				desc: '@adds 10 to your army when you attack@does not help with defense<>Throws a rock the size of a cow. Once, by mistake, threw a cow.',
				icon: ic(7, 1),
				cost: { 'lumber': 100, 'hard metal ingot': 5 },
				use: { 'worker': 3, 'metal tools': 1 },
				effects: [],
				req: { 'nations_siegecraft': true },
				category: 'nations_army',
				priority: 4,
			});

			/*=====================================================================================
			POLICIES
			=======================================================================================*/
			G.policyCategories.push({ id: 'nations', name: '<font color="#f2c53d">Foreign affairs</font>' });
			CIVS.forEach(function (c) {
				new G.Policy({
					name: c.policy,
					displayName: 'The ' + c.name,
					desc: 'How you treat the ' + c.name + ' of ' + c.land + '. ' + c.about,
					icon: c.icon,
					cost: {},
					startMode: 'peace',
					req: active(c.contact),
					modes: {
						'peace': { name: 'Live in peace', desc: 'Leave them alone. During a war, this asks for peace: free if you are winning, but if you are losing you pay reparations. This also ends an alliance.' },
						'gifts': { name: 'Send gifts', desc: 'Every 30 days, send [food] to improve their opinion of you. This keeps an alliance going if you have one. During a war, this asks for peace.' },
						'alliance': { name: 'Propose an alliance', desc: 'Needs an opinion of at least ' + ALLIANCE_OPINION + '. Allies fight beside you, trade for better prices, and send food when you starve. Their rivals will like you less.', req: { 'nations_diplomacy': true } },
						'war': { name: 'Declare war', desc: '<b>Start a war right away.</b> Your people and the other civilizations will not like it. Win, and you get spoils and ' + TRIBUTE_YEARS + ' years of tribute. Lose, and they plunder your stores.', req: { 'nations_standing_army': true } },
					},
					category: 'nations',
				});
			});
			new G.Policy({
				name: 'nations_army_orders',
				displayName: 'Army orders',
				desc: 'How your army fights in every war.',
				icon: ic(7, 4),
				cost: {},
				startMode: 'balanced',
				req: { 'nations_standing_army': true },
				modes: {
					'defend': { name: 'Hold the line', desc: 'Fight at home with everything you have. You lose fewer [nations_warrior]s and your full defense counts, but wars are won slowly.' },
					'balanced': { name: 'Balanced', desc: 'Your army marches, while half of your home defense helps.' },
					'attack': { name: 'All-out attack', desc: 'Your army and [nations_siege_engine]s fight 25% harder, but home defense does not count and you lose more [nations_warrior]s.' },
				},
				category: 'nations',
			});
			new G.Policy({
				name: 'nations_call_to_arms',
				displayName: 'Calls for help',
				desc: 'What to do when one of your allies is attacked by its rival.',
				icon: ic(7, 3),
				cost: {},
				startMode: 'supplies',
				req: { 'nations_diplomacy': true },
				modes: {
					'supplies': { name: 'Send supplies', desc: 'Send [food]. Your ally is grateful.' },
					'join': { name: 'Join the war', desc: 'Declare war on the attacker. Your ally will never forget it. If a truce forbids it, you send supplies instead.' },
					'stay': { name: 'Stay out of it', desc: 'Do nothing. Your ally will be hurt.' },
				},
				category: 'nations',
			});

			/*=====================================================================================
			TECHNOLOGIES
			=======================================================================================*/
			function tech(name, title, icon, cost, req, desc, extra) {
				var t = { name: name, displayName: title, icon: icon, cost: { 'insight': cost }, req: reqs(req), desc: desc, category: G.techByName['tribalism'].category || 'tier1' };
				for (var i in extra) t[i] = extra[i];
				new G.Tech(t);
			}
			tech('nations_first_contact', 'First contact', techIcon(7, 0, 2), 20, { 'sedentism': true, 'oral tradition': true, 'policies': true },
				'@your people can meet other civilizations@unlocks [nations_envoy,Envoys]<>Smoke on the horizon, and it is not ours.',
				{ chance: 3, tutorialMesg: ['tutorial', 'Other civilizations will now find you. Each one appears in your resource list with its opinion of you, and in the Policies tab, where you choose between peace, gifts, alliance and war.', ic(7, 0)] });
			tech('nations_trade_corridors', 'Trade corridors', techIcon(0, 1, 0), 30, { 'nations_first_contact': true, 'building': true },
				'@unlocks [nations_corridor]s and [nations_caravan]s, which swap your goods for foreign ones<>A road is just a promise between two towns.',
				{ chance: 3, tutorialMesg: ['tutorial', 'Build a trade corridor and use its mode button to choose a civilization. Then build caravans and choose what they sell. Each corridor has room for ' + CARAVANS_PER_CORRIDOR + ' caravans.', ic(0, 1)] });
			tech('nations_standing_army', 'Standing army', techIcon(2, 1, 1), 30, { 'nations_first_contact': true, 'spears': true },
				'@unlocks [nations_warrior]s and [nations_watchtower]s@you can declare war on other civilizations<>Hunters come home for supper. Warriors wait.',
				{ chance: 2 });
			tech('nations_diplomacy', 'Diplomacy', techIcon(0, 3, 2), 35, { 'nations_first_contact': true, 'code of law': true },
				'@unlocks alliances@unlocks [nations_embassy,Embassies]<>Words that hold even when nobody is watching.');
			tech('nations_fortification', 'Fortification', techIcon(6, 2, 1), 50, { 'nations_standing_army': true, 'masonry': true },
				'@[nations_watchtower]s are 60% stronger@unlocks [nations_barracks]');
			tech('nations_metal_arms', 'Metal arms', techIcon(4, 1, 1), 60, { 'nations_standing_army': true, 'smelting': true, 'weapon blacksmithery': true },
				'@[nations_warrior]s can fight with [' + METAL + '], and become three times as strong as with spears');
			tech('nations_paved_corridors', 'Paved corridors', techIcon(4, 2, 0), 60, { 'nations_trade_corridors': true, 'masonry': true, 'quarrying': true },
				'@each [nations_corridor] has room for 60% more [nations_caravan]s@[nations_caravan]s bring back more goods');
			tech('nations_siegecraft', 'Siegecraft', techIcon(7, 1, 1), 90, { 'nations_metal_arms': true, 'carpentry': true, 'iron-working': true },
				'@unlocks [nations_siege_engine]s<>Walls are only an opinion.');
			tech('nations_caravanserais', 'Caravanserais', techIcon(5, 2, 0), 120, { 'nations_paved_corridors': true, 'guilds': true },
				'@rest houses along your [nations_corridor]s let [nations_caravan]s bring back even more goods<>Hot tea, dry hay, and news from everywhere.');
			tech('nations_trade_league', 'Trade league', techIcon(1, 3, 0), 200, { 'nations_caravanserais': true, 'nations_diplomacy': true },
				'@allies pay twice as large a bonus to your [nations_caravan]s');
			tech('nations_war_academy', 'War academy', techIcon(7, 2, 1), 250, { 'nations_fortification': true, 'nations_metal_arms': true, 'guilds': true },
				'@all [nations_warrior]s are 30% stronger<>The first lesson is how not to need the second.');

			/*=====================================================================================
			TRAITS
			=======================================================================================*/
			CIVS.forEach(function (c) {
				new G.Trait({
					name: c.contact,
					displayName: 'Contact: the ' + c.name,
					desc: '@you have met the ' + c.name + ' of ' + c.land + '@unlocks their policy, and [nations_corridor]s that lead to them<>' + c.about,
					icon: c.icon,
					chance: 1000,
					req: NEVER,
					category: 'knowledge',
				});
			});
			new G.Trait({
				name: 'nations_merchant_spirit', displayName: 'Merchant spirit',
				desc: '@[nations_caravan]s bring back more goods<>Your people can no longer buy a turnip without haggling.',
				icon: techIcon(5, 3, 0), cost: { 'culture': 10 }, chance: 50, req: { 'nations_trade_corridors': true }, category: 'culture',
			});
			new G.Trait({
				name: 'nations_martial_tradition', displayName: 'Martial tradition',
				desc: '@[nations_warrior]s are 10% stronger<>Every family has a shield on the wall, and a story about the dent.',
				icon: techIcon(6, 3, 1), cost: { 'culture': 10 }, chance: 50, req: { 'nations_standing_army': true }, category: 'culture',
			});
			new G.Trait({
				name: 'nations_victorious', displayName: 'Feared in battle',
				desc: '@earned by winning 3 wars@[nations_warrior]s are 15% stronger',
				icon: techIcon(4, 3, 1), chance: 1000, req: NEVER, category: 'culture',
			});
			new G.Trait({
				name: 'nations_peacemakers', displayName: 'Peacemakers',
				desc: '@earned by having 3 allies at the same time@every civilization is friendlier to you in the long run',
				icon: techIcon(3, 3, 2), chance: 1000, req: NEVER, category: 'culture',
			});
			new G.Trait({
				name: 'nations_crossroads', displayName: 'Crossroads of the world',
				desc: '@earned by having open [nations_corridor]s to all ' + CIVS.length + ' civilizations@[nations_caravan]s bring back more goods',
				icon: techIcon(2, 3, 0), chance: 1000, req: NEVER, category: 'culture',
			});
		}
	});
})();