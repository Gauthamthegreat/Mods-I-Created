/*
	TRANSPORT
	A NeverEnding Legacy mod about getting people and goods around, from porters and sleds
	to carts, riverboats, sailing ships, steam trains, trucks and airplanes.

	Works with the plain game or with Magix (magix-fix version). Nothing else is required.
	Load it AFTER magixUtils.js and magix.js, and after the mods your save already uses.

	Everything this mod adds has an id starting with transport_.

	NOTE FOR ANYONE EDITING THIS FILE: the game saves things by their order.
	Changing numbers, icons and text is safe. Adding, removing or reordering resources, units,
	unit modes, techs, traits or policies will scramble saves that already use the mod.
*/
(function () {
	//The icons are stored inside this file, so there is no image to host separately.
	var ICONS = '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';
	function iconSheet() {
		if (window.transportModSheet) return window.transportModSheet;//this file can run more than once per session
		var url = 'data:image/png;base64,' + ICONS;
		try {
			var raw = atob(ICONS), bytes = new Uint8Array(raw.length);
			for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
			//a short link keeps the page light; the game turns // into a line break inside tooltips, so the link is written as /\/
			url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' })).replace('//', '/\\/');
		} catch (e) { }
		window.transportModSheet = url;
		return url;
	}

	G.AddData({
		name: 'Transport',
		author: 'Adele',
		desc: 'Get people and goods moving, from porters and sleds to carts, riverboats, sailing ships, steam trains, trucks and airplanes. Build roads, canals and railways, and keep everyone connected to make your gathering units work faster. Works with or without Magix.',
		engineVersion: 1,
		manifest: 0,
		sheets: { 'transportSheet': iconSheet() },
		func: function () {
			//Magix's second race (elves) uses different research resources, so this mod stays out of its way.
			if (G.modsByName['Elves'] || !G.dict['gatherer'] || !G.dict['masonry']) return;

			var MAGIX = !!G.modsByName['MagixUtils'];
			var S = 'transportSheet';
			function ic(x, y) { return [x, y, S]; }
			function techIcon(x, y) { return [x, y, S, 7, 1, S]; }

			/*=====================================================================================
			SETTINGS (safe to change)
			=======================================================================================*/
			var JOURNEYS_PER_PERSON = 0.1;//journeys each person wants per day
			var HAPPINESS_PER_PERSON = 0.01;//happiness per person per day at 100% coverage
			//the most that full coverage can add to gathering units, in percent; every tech you own adds its share
			var BOOST = {
				'transport_hauling': 10, 'transport_wheel': 4, 'transport_paving': 4,
				'transport_steam': 4, 'transport_motors': 4, 'transport_flight': 4,
			};

			function maxBoost() {
				var total = 0;
				for (var i in BOOST) { if (G.has(i)) total += BOOST[i]; }
				return total;
			}
			function focus() { return G.checkPolicy('transport_focus'); }
			function goodsBoost() {//in percent
				var f = focus();
				return G.getRes('transport_coverage').amount / 100 * maxBoost() * (f == 'goods' ? 1.25 : f == 'people' ? 0.75 : 1);
			}
			function peopleJoy() { var f = focus(); return f == 'people' ? 2 : f == 'goods' ? 0 : 1; }
			function journeysNeeded() { return Math.ceil(G.getRes('population').amount * JOURNEYS_PER_PERSON); }

			/*=====================================================================================
			RESOURCES
			=======================================================================================*/
			G.resCategories['transport'] = {
				name: '<font color="#8fc4f0">Transport</font>',
				base: [],
				side: [],
			};

			//The gathering bonus is added on the first day, so that it also reaches units from mods loaded after this one.
			var boosted = false;
			function boostGatherers() {
				if (boosted) return;
				boosted = true;
				G.unit.forEach(function (unit) {
					if (unit.category != 'production' || unit.wonder) return;
					//goes first in the list because Magix looks up some effects by counting from the end
					unit.effects.unshift({ type: 'mult', get value() { return 1 + goodsBoost() / 100; } });
				});
			}

			new G.Res({
				name: 'transport_coverage',
				displayName: 'Transport coverage',
				desc: '',
				icon: ic(1, 0),
				fractional: true,
				category: 'transport',
				tick: function (me) {
					boostGatherers();
					me.hidden = !G.has('transport_hauling');
					me.visible = !me.hidden;
					if (!(me.amount >= 0)) me.amount = 0;
					var journeys = G.getRes('transport_journeys'), need = journeysNeeded();
					if (journeys.transportSpare === undefined || !(need > 0)) {//first day after loading: not everything has been counted yet
						journeys.transportSpare = journeys.amount;
						return;
					}
					//Units can skip a day or work twice depending on happiness, so spare journeys last a few days to even things out.
					var made = Math.max(0, journeys.amount - journeys.transportSpare);
					if (journeys.transportMade === undefined) journeys.transportMade = made;
					journeys.transportMade += (made - journeys.transportMade) * 0.1;
					if (journeys.transportMade < 0.05) journeys.transportMade = 0;
					var target = Math.min(100, 100 * journeys.amount / need);
					me.amount = Math.max(0, Math.min(100, me.amount + (target - me.amount) * 0.03));
					if (Math.abs(target - me.amount) < 0.05) me.amount = target;
					var spare = Math.floor(Math.max(0, Math.min(need * 4, journeys.amount - need)));
					if (journeys.amount > spare) G.lose('transport_journeys', journeys.amount - spare, 'daily travel');
					journeys.transportSpare = journeys.amount;
					var joy = G.getRes('population').amount * HAPPINESS_PER_PERSON * me.amount / 100 * peopleJoy();
					if (joy > 0) G.gain('happiness', joy, 'easy travel');
				},
				getDisplayAmount: function () { return Math.round(this.amount) + '%'; },
			});
			Object.defineProperty(G.getDict('transport_coverage'), 'desc', {
				configurable: true, enumerable: true, set: function () { },
				get: function () {
					return 'How well people and goods can get around. It slowly follows the number of [transport_journeys] made each day, and reaches 100% when everyone gets the journeys they need.'
						+ '//Units in the <b>Gathering</b> category work faster when it is high, and your people are [happiness,happier]. Better kinds of transport raise the limit of the bonus.'
						+ '//<b>Right now: +' + Math.round(goodsBoost() * 10) / 10 + '% gathering</b> (up to +' + maxBoost() + '% at full coverage' + (focus() == 'goods' ? ', and a quarter more from [transport_focus]' : focus() == 'people' ? ', and a quarter less from [transport_focus]' : '') + ').';
				},
			});
			new G.Res({
				name: 'transport_journeys',
				displayName: 'Journeys',
				desc: 'Trips made by your [transport_porter]s, [transport_carter]s, boats, trains and everything else that moves. Every 10 [population,People] need 1 journey per day.//The number on the left is how many are made per day lately, and the number on the right is how many are needed. Spare journeys are only useful for a few days, so there is no point in making far too many.',
				icon: ic(0, 0),
				category: 'transport',
				tick: function (me) { me.hidden = !G.has('transport_hauling'); },
				getDisplayAmount: function () { return B(Math.round(this.transportMade || 0)) + '<wbr>/' + B(journeysNeeded()); },
			});

			//everything below is used by units; the number on the left is how much is busy
			function supply(id, name, icon, desc, wear, context, turnsTo) {
				var res = {
					name: id, displayName: name, icon: icon, category: 'transport', displayUsed: true,
					desc: desc + '//The number on the left is how much is in use, while the number on the right is how much you have.',
					tick: function (me) { G.lose(me.name, randomFloor(me.amount * wear), context); },
				};
				if (turnsTo) { res.turnToByContext = {}; res.turnToByContext[context] = turnsTo; }
				new G.Res(res);
			}
			supply('transport_road', 'Roads', ic(2, 0), 'Carts, bicycles and motor vehicles need them. Built by a [transport_road_crew].//Roads wear out little by little, so they need some upkeep.', 0.001, 'wear');
			supply('transport_canal', 'Canals', ic(3, 0), 'Straight, calm water for boats. Dug by a [transport_road_crew].', 0.0005, 'silting up');
			supply('transport_track', 'Railway track', ic(4, 0), 'Two rails and a great many sleepers. Laid by a [transport_road_crew].', 0.0005, 'wear');
			supply('transport_horse', 'Horses', ic(6, 0), 'Strong, fast and fond of apples. Raised in a [transport_stable] to pull carts.//Old horses leave some [hide]s and [bone]s behind.', 0.001, 'old age', { 'hide': 1, 'bone': 1 });
			supply('transport_sled', 'Sleds', ic(7, 0), 'A few poles lashed together. It slides better than it looks. Used by [transport_porter]s.', 0.001, 'wear');
			supply('transport_cart', 'Carts', ic(0, 1), 'Two wheels and a lot of hay. Used by [transport_carter]s.', 0.0007, 'wear');
			supply('transport_boat', 'Riverboats', ic(1, 1), 'Flat boats that float even when overloaded, which is always. Used at a [transport_landing].', 0.0007, 'wear');
			supply('transport_ship', 'Sailing ships', ic(2, 1), 'Tall masts, big sails and room for everything. Used at a [transport_harbor].', 0.0005, 'wear');
			supply('transport_bicycle', 'Bicycles', ic(3, 1), 'The horse that does not eat. Used by [transport_porter]s.', 0.0007, 'wear');
			supply('transport_locomotive', 'Locomotives', ic(4, 1), 'Coal goes in, whistling comes out. Used at a [transport_station].', 0.0004, 'wear');
			supply('transport_motor', 'Motor vehicles', ic(5, 1), 'Trucks and buses. Used at a [transport_depot].', 0.0007, 'wear');
			supply('transport_airplane', 'Airplanes', ic(6, 1), 'Wood, wire, metal and nerve. Used at a [transport_airfield].', 0.0005, 'wear');
			new G.Res({
				name: 'transport_fuel',
				displayName: 'Motor fuel',
				desc: 'Burned by motor vehicles and airplanes. Made in a [transport_refinery] out of [coal]' + (G.dict['oil'] ? ' or [oil]' : '') + '. It keeps forever in a closed barrel.',
				icon: ic(5, 0),
				category: 'transport',
			});

			/*=====================================================================================
			UNITS
			=======================================================================================*/
			var category = { id: 'transport', name: 'Transport' }, place = G.unitCategories.length;
			G.unitCategories.forEach(function (c, i) { if (c.id == 'exploration') place = i + 1; });
			G.unitCategories.splice(place, 0, category);

			var POST = { type: 'mult', value: 1.15, req: { 'transport_post': true } };
			var CONTAINERS = { type: 'mult', value: 1.2, req: { 'transport_containers': true } };
			function trips(n, mode) {
				var effect = { type: 'gather', what: { 'transport_journeys': n }, exact: true };
				if (mode) effect.mode = mode;
				return effect;
			}
			//Now and then someone gets hurt. risk: share of the working units that have an accident each day
			function accidents(risk, text) {
				return {
					type: 'function', func: function (me) {
						var n = randomFloor(Math.max(0, me.amount - me.idle) * risk * (G.has('transport_rules') ? 0.3 : 1));
						if (me.mode && me.mode.id == 'off') return;
						if (n > 0) n = G.lose('adult', n, 'transport accident');
						if (!(n > 0)) return;
						G.gain('wounded', n, 'transport accident');
						G.Message({
							type: 'bad', mergeId: 'transportAccident-' + me.unit.name, icon: me.unit.icon, args: { n: n },
							textFunc: function (args) { return B(args.n) + (args.n == 1 ? ' person was' : ' people were') + ' wounded in ' + text + '.'; },
						});
					},
				};
			}

			new G.Unit({
				name: 'transport_road_crew',
				displayName: 'Road crew',
				desc: '@builds and repairs [transport_road], [transport_canal] and [transport_track]<>Two people dig, and one person tells them where.',
				icon: ic(0, 2),
				cost: { 'food': 20 },
				use: { 'worker': 3, 'knapped tools': 3 },
				gizmos: true,
				modes: {
					'off': G.MODE_OFF,
					'dirt': { name: 'Dirt roads', icon: ic(0, 0), desc: 'Clear paths and flatten the ground. Free, but slow. One crew can look after about 200 [transport_road].' },
					'paved': { name: 'Paved roads', icon: ic(2, 0), desc: 'Build [transport_road] four times as fast, using 6 [stone] per day.', req: { 'transport_paving': true } },
					'canal': { name: 'Canals', icon: ic(3, 0), desc: 'Dig [transport_canal], using 4 [stone] and 1 [lumber] per day.', req: { 'transport_canals': true } },
					'track': { name: 'Railway track', icon: ic(4, 0), desc: 'Lay [transport_track], using 0.5 [hard metal ingot], 2 [lumber] and 4 [stone] per day.', req: { 'transport_steam': true } },
				},
				effects: [
					{ type: 'gather', what: { 'transport_road': 0.2 }, exact: true, mode: 'dirt' },
					{ type: 'convert', from: { 'stone': 6 }, into: { 'transport_road': 0.8 }, mode: 'paved' },
					{ type: 'convert', from: { 'stone': 4, 'lumber': 1 }, into: { 'transport_canal': 0.4 }, mode: 'canal' },
					{ type: 'convert', from: { 'hard metal ingot': 0.5, 'lumber': 2, 'stone': 4 }, into: { 'transport_track': 0.4 }, mode: 'track' },
				],
				req: { 'transport_roads': true },
				category: 'transport',
				priority: 6,
			});
			new G.Unit({
				name: 'transport_stable',
				displayName: 'Stable',
				desc: '@raises [transport_horse], enough to keep a herd of about 50<>It smells of hay, leather and horse. Mostly horse.',
				icon: ic(1, 2),
				cost: { 'archaic building materials': 50 },
				use: { 'worker': 1, 'land': 2 },
				upkeep: { 'water': 2 },
				effects: [
					{ type: 'gather', what: { 'transport_horse': 0.05 }, exact: true },
				],
				req: { 'transport_horses': true },
				category: 'transport',
				priority: 6,
			});

			//the workshop turns materials into one vehicle every few days
			var VEHICLES = [
				{ mode: 'sled', makes: 'transport_sled', name: 'Sleds', icon: ic(7, 0), every: 3, from: { 'stick': 10, 'hide': 1 } },
				{ mode: 'cart', makes: 'transport_cart', name: 'Carts', icon: ic(0, 1), every: 5, from: { 'lumber': 12, 'hide': 1 }, tech: 'transport_wheel' },
				{ mode: 'boat', makes: 'transport_boat', name: 'Riverboats', icon: ic(1, 1), every: 8, from: { 'log': 8, 'hide': 2 }, tech: 'transport_river' },
				{ mode: 'ship', makes: 'transport_ship', name: 'Sailing ships', icon: ic(2, 1), every: 20, from: { 'lumber': 200, 'leather': 10, 'hard metal ingot': 5 }, tech: 'transport_sailing' },
				{ mode: 'bicycle', makes: 'transport_bicycle', name: 'Bicycles', icon: ic(3, 1), every: 5, from: { 'strong metal ingot': 1, 'leather': 1 }, tech: 'transport_cycling' },
				{ mode: 'locomotive', makes: 'transport_locomotive', name: 'Locomotives', icon: ic(4, 1), every: 25, from: { 'strong metal ingot': 30, 'hard metal ingot': 30, 'lumber': 20 }, tech: 'transport_steam' },
				{ mode: 'motor', makes: 'transport_motor', name: 'Motor vehicles', icon: ic(5, 1), every: 12, from: { 'strong metal ingot': 10, 'hard metal ingot': 5, 'leather': 2 }, tech: 'transport_motors' },
				{ mode: 'airplane', makes: 'transport_airplane', name: 'Airplanes', icon: ic(6, 1), every: 30, from: { 'strong metal ingot': 40, 'lumber': 40, 'leather': 10 }, tech: 'transport_flight' },
			];
			function recipe(from) {
				var parts = [];
				for (var i in from) parts.push(from[i] + ' [' + i + ']');
				var last = parts.pop();
				return parts.length ? parts.join(', ') + ' and ' + last : last;
			}
			var shopModes = { 'off': G.MODE_OFF }, shopEffects = [];
			VEHICLES.forEach(function (v) {
				//spread evenly over the days, so that building never gets stuck waiting for one particular day
				var from = {}, into = {};
				for (var i in v.from) from[i] = v.from[i] / v.every;
				into[v.makes] = 1 / v.every;
				shopModes[v.mode] = { name: v.name, icon: v.icon, desc: 'Use ' + recipe(v.from) + ' to build 1 of [' + v.makes + ']. It takes about ' + v.every + ' days.' };
				if (v.tech) { shopModes[v.mode].req = {}; shopModes[v.mode].req[v.tech] = true; }
				shopEffects.push({ type: 'convert', from: from, into: into, mode: v.mode });
			});
			new G.Unit({
				name: 'transport_workshop',
				displayName: 'Vehicle workshop',
				desc: '@builds sleds, carts, boats and every other vehicle you know how to make<>There is always one piece left over.',
				icon: ic(2, 2),
				cost: { 'archaic building materials': 50 },
				use: { 'worker': 2, 'land': 1, 'knapped tools': 2 },
				gizmos: true,
				modes: shopModes,
				effects: shopEffects.concat([
					{ type: 'mult', value: 1.2, req: { 'transport_proud_makers': true } },
				]),
				req: { 'transport_hauling': true },
				category: 'transport',
				priority: 6,
			});

			new G.Unit({
				name: 'transport_porter',
				displayName: 'Porter',
				desc: '@makes 2 [transport_journeys] per day on foot, 4 with a sled or 10 on a bicycle<>Has carried everything at least once, including the neighbor.',
				icon: ic(3, 2),
				cost: { 'food': 10 },
				use: { 'worker': 1 },
				gizmos: true,
				modes: {
					'foot': { name: 'On foot', icon: ic(3, 2), desc: 'Makes 2 [transport_journeys] per day. Needs nothing but strong legs.' },
					'sled': { name: 'With a sled', icon: ic(7, 0), desc: 'Makes 4 [transport_journeys] per day. Uses 1 of your [transport_sled].', use: { 'transport_sled': 1 } },
					'bicycle': { name: 'On a bicycle', icon: ic(3, 1), desc: 'Makes 10 [transport_journeys] per day. Uses 1 of your [transport_bicycle] and 1 of your [transport_road].', use: { 'transport_bicycle': 1, 'transport_road': 1 }, req: { 'transport_cycling': true } },
				},
				effects: [trips(2, 'foot'), trips(4, 'sled'), trips(10, 'bicycle'), POST],
				req: { 'transport_hauling': true },
				category: 'transport',
				priority: 4,
			});
			new G.Unit({
				name: 'transport_carter',
				displayName: 'Carter',
				desc: '@makes 8 [transport_journeys] per day with a handcart, or 16 with a horse@needs [transport_road]<>Knows every pothole between here and the next village by name.',
				icon: ic(4, 2),
				cost: { 'food': 20 },
				use: { 'worker': 2 },
				staff: { 'transport_cart': 1, 'transport_road': 2 },
				gizmos: true,
				modes: {
					'hand': { name: 'Handcart', icon: ic(0, 1), desc: 'Pull the cart by hand. Makes 8 [transport_journeys] per day.' },
					'horse': { name: 'Horse and cart', icon: ic(6, 0), desc: 'Let a horse do the pulling. Makes 16 [transport_journeys] per day. Uses 1 of your [transport_horse].', use: { 'transport_horse': 1 }, req: { 'transport_horses': true } },
				},
				effects: [trips(8, 'hand'), trips(16, 'horse'), POST],
				req: { 'transport_wheel': true },
				category: 'transport',
				priority: 4,
			});
			new G.Unit({
				name: 'transport_landing',
				displayName: 'River landing',
				desc: '@makes 24 [transport_journeys] per day by river, or 40 by canal<>Mind the gap. It is full of water.',
				icon: ic(5, 2),
				cost: { 'archaic building materials': 80 },
				use: { 'worker': 3, 'land': 1 },
				staff: { 'transport_boat': 2 },
				gizmos: true,
				modes: {
					'river': { name: 'River boats', icon: ic(1, 1), desc: 'Follow the rivers. Makes 24 [transport_journeys] per day.' },
					'canal': { name: 'Canal boats', icon: ic(3, 0), desc: 'Take the straight way. Makes 40 [transport_journeys] per day. Uses 4 of your [transport_canal].', use: { 'transport_canal': 4 }, req: { 'transport_canals': true } },
				},
				effects: [trips(24, 'river'), trips(40, 'canal'), POST, CONTAINERS],
				req: { 'transport_river': true },
				category: 'transport',
				priority: 4,
			});
			new G.Unit({
				name: 'transport_harbor',
				displayName: 'Harbor',
				desc: '@sends ships along the coast, making 120 [transport_journeys] per day@its crews also bring home some [seafood]@stores 500 [food] and 500 materials@storms sometimes leave sailors [wounded]<>The light is always on. So is the kettle.',
				icon: ic(6, 2),
				cost: { 'basic building materials': 200 },
				use: { 'worker': 10, 'land': 3 },
				staff: { 'transport_ship': 2 },
				effects: [
					trips(120),
					{ type: 'gather', what: { 'seafood': 15 } },
					{ type: 'provide', what: { 'added food storage': 500, 'added material storage': 500 } },
					accidents(1 / 500, 'storms at sea'),
					POST, CONTAINERS,
				],
				req: { 'transport_sailing': true },
				category: 'transport',
				priority: 4,
			});
			new G.Unit({
				name: 'transport_station',
				displayName: 'Railway station',
				desc: '@makes 400 [transport_journeys] per day, burning 5 [coal]@needs 1 locomotive and 20 [transport_track]@stores 1000 [food] and 1000 materials@trains sometimes have accidents<>The 7:15 has never once left at 7:15.',
				icon: ic(7, 2),
				cost: { 'basic building materials': 400, 'hard metal ingot': 20 },
				use: { 'worker': 12, 'land': 4 },
				staff: { 'transport_locomotive': 1, 'transport_track': 20 },
				effects: [
					{ type: 'convert', from: { 'coal': 5 }, into: { 'transport_journeys': 400 } },
					{ type: 'provide', what: { 'added food storage': 1000, 'added material storage': 1000 } },
					accidents(1 / 500, 'railway accidents'),
					POST, CONTAINERS,
				],
				req: { 'transport_steam': true },
				category: 'transport',
				priority: 4,
			});
			new G.Unit({
				name: 'transport_depot',
				displayName: 'Motor depot',
				desc: '@runs trucks or buses on your [transport_road]@burns 3 [transport_fuel] per day@motor vehicles often have accidents until you learn [transport_rules]<>Honk if you can hear this.',
				icon: ic(0, 3),
				cost: { 'basic building materials': 150 },
				use: { 'worker': 4, 'land': 2 },
				staff: { 'transport_motor': 3, 'transport_road': 10 },
				gizmos: true,
				modes: {
					'truck': { name: 'Trucks', icon: ic(5, 1), desc: 'Carry goods from door to door. Makes 200 [transport_journeys] per day.' },
					'bus': { name: 'Buses', icon: ic(3, 3), desc: 'Carry people where they want to go. Makes 150 [transport_journeys] per day and brings 5 [happiness].' },
				},
				effects: [
					{ type: 'convert', from: { 'transport_fuel': 3 }, into: { 'transport_journeys': 200 }, mode: 'truck' },
					{ type: 'convert', from: { 'transport_fuel': 3 }, into: { 'transport_journeys': 150, 'happiness': 5 }, mode: 'bus' },
					accidents(1 / 150, 'traffic accidents'),
					POST,
					{ type: 'mult', value: 1.2, req: { 'transport_containers': true }, mode: 'truck' },
				],
				req: { 'transport_motors': true },
				category: 'transport',
				priority: 4,
			});
			new G.Unit({
				name: 'transport_airfield',
				displayName: 'Airfield',
				desc: '@makes 900 [transport_journeys] per day, burning 12 [transport_fuel]@pilots also explore your territory and spot new [land] from above@airplanes sometimes have accidents<>Please return your seat to the upright position. It is a barrel.',
				icon: ic(1, 3),
				cost: { 'basic building materials': 500 },
				use: { 'worker': 15, 'land': 10 },
				staff: { 'transport_airplane': 2 },
				effects: [
					{ type: 'convert', from: { 'transport_fuel': 12 }, into: { 'transport_journeys': 900 } },
					{ type: 'explore', explored: 0.5, unexplored: 0.05 },
					accidents(1 / 300, 'flying accidents'),
					POST,
				],
				req: { 'transport_flight': true },
				category: 'transport',
				priority: 4,
			});
			var fuelModes = { 'coal': { name: 'From coal', icon: [12, 8], desc: 'Turn 6 [coal] into 5 [transport_fuel] every day.' } };
			var fuelEffects = [{ type: 'convert', from: { 'coal': 6 }, into: { 'transport_fuel': 5 }, mode: 'coal' }];
			if (G.dict['oil'] && G.dict['oil-digging']) {//Magix only
				fuelModes['oil'] = { name: 'From oil', icon: G.dict['oil'].icon, desc: 'Turn 6 [oil] into 12 [transport_fuel] every day.', req: { 'oil-digging': true } };
				fuelEffects.push({ type: 'convert', from: { 'oil': 6 }, into: { 'transport_fuel': 12 }, mode: 'oil' });
			}
			new G.Unit({
				name: 'transport_refinery',
				displayName: 'Fuel refinery',
				desc: '@makes [transport_fuel] for motor vehicles and airplanes<>No smoking, please. The building does enough of that.',
				icon: ic(2, 3),
				cost: { 'basic building materials': 200, 'hard metal ingot': 20 },
				use: { 'worker': 4, 'land': 2 },
				gizmos: true,
				modes: fuelModes,
				effects: fuelEffects,
				req: { 'transport_motors': true },
				category: 'transport',
				priority: 5,
			});

			/*=====================================================================================
			TECHS
			Costs are [insight without Magix, insight with Magix], because Magix has much longer research.
			=======================================================================================*/
			function tech(id, name, icon, cost, req, desc, extra) {
				var reqs = {};
				for (var i in req) { if (G.dict[i] || i.indexOf('transport_') == 0) reqs[i] = req[i]; }//skips Magix-only requirements without Magix
				var boost = BOOST[id] ? '@[transport_coverage] can add ' + (id == 'transport_hauling' ? 'up to ' + BOOST[id] + '%' : 'another ' + BOOST[id] + '%') + ' to the speed of your gathering units' : '';
				var parts = desc.split('<>');
				var me = {
					name: id, displayName: name, icon: icon,
					desc: parts[0] + boost + (parts[1] ? '<>' + parts[1] : ''),
					cost: { 'insight': cost[MAGIX ? 1 : 0] }, req: reqs, chance: 2,
				};
				if (MAGIX) me.category = 'tier1';
				for (var i in extra) me[i] = extra[i];
				new G.Tech(me);
			}
			tech('transport_hauling', 'Hauling', techIcon(3, 2), [10, 10],
				{ 'tool-making': true, 'sedentism': true },
				'@unlocks [transport_porter]s, who carry people\'s goods around@unlocks the [transport_workshop], which builds sleds<>Put it on something. Pull the something.',
				{ chance: 3, tutorialMesg: ['tutorial', 'Porters make journeys every day. When there are enough journeys for everyone, your transport coverage rises and your gathering units work faster. Every 10 people need 1 journey per day.', ic(1, 0)] });
			tech('transport_roads', 'Road building', techIcon(0, 2), [15, 15],
				{ 'transport_hauling': true, 'digging': true },
				'@unlocks the [transport_road_crew], which clears dirt roads<>A path is a road that nobody has complained about yet.', { chance: 3 });
			tech('transport_horses', 'Horse taming', techIcon(7, 3), [25, 25],
				{ 'hunting': true, 'building': true, 'transport_hauling': true },
				'@unlocks the [transport_stable], which raises [transport_horse]@[wanderer]s and [scout]s explore 20% faster on horseback<>The first rider lasted four seconds. The second one lasted five.');
			tech('transport_wheel', 'The wheel', techIcon(2, 2), [30, 30],
				{ 'transport_roads': true, 'carpentry': true },
				'@the [transport_workshop] can build [transport_cart]@unlocks [transport_carter]s<>It took a while, because the square one almost worked.');
			tech('transport_river', 'River transport', techIcon(5, 2), [25, 25],
				{ 'transport_hauling': true, 'fishing': true, 'woodcutting': true, 'building': true },
				'@the [transport_workshop] can build [transport_boat]@unlocks the [transport_landing]<>The river was going that way anyway.');
			tech('transport_paving', 'Paved roads', techIcon(2, 0), [35, 50],
				{ 'transport_wheel': true, 'masonry': true },
				'@a [transport_road_crew] can build [transport_road] four times as fast out of [stone]');
			tech('transport_post', 'Postal service', techIcon(6, 3), [40, 70],
				{ 'transport_horses': true, 'transport_roads': true, 'code of law': true, 'writing': true },
				'@everything makes 15% more [transport_journeys], thanks to planned routes and fresh horses<>Neither snow nor rain, though fog is a matter of opinion.');
			tech('transport_canals', 'Canals', techIcon(3, 0), [45, 80],
				{ 'transport_river': true, 'construction': true },
				'@a [transport_road_crew] can dig [transport_canal]@a [transport_landing] can use canal boats, which make far more [transport_journeys]');
			tech('transport_sailing', 'Sailing ships', techIcon(2, 1), [50, 100],
				{ 'transport_river': true, 'construction': true, 'weaving': true, 'smelting': true },
				'@the [transport_workshop] can build [transport_ship]@unlocks the [transport_harbor]<>Why paddle when the sky can do it for you?');
			tech('transport_cycling', 'Bicycles', techIcon(3, 1), [60, 180],
				{ 'transport_paving': true, 'steel-making': true, 'leather-working': true },
				'@the [transport_workshop] can build [transport_bicycle]@[transport_porter]s can ride them<>You never forget how. You do forget where you parked.');
			tech('transport_steam', 'Steam railways', techIcon(4, 1), [70, 250],
				{ 'transport_paving': true, 'steel-making': true, 'construction': true, 'prospecting': true },
				'@the [transport_workshop] can build [transport_locomotive]@a [transport_road_crew] can lay [transport_track]@unlocks the [transport_station]<>A kettle with ambition.');
			tech('transport_containers', 'Shipping containers', techIcon(5, 3), [75, 400],
				{ 'transport_steam': true, 'transport_sailing': true },
				'@each [transport_landing], [transport_harbor], [transport_station] and truck depot makes 20% more [transport_journeys]<>The best idea in the history of transport is a box.');
			tech('transport_motors', 'Motor vehicles', techIcon(5, 1), [80, 500],
				{ 'transport_steam': true },
				'@the [transport_workshop] can build [transport_motor]@unlocks the [transport_depot]@unlocks the [transport_refinery], which makes [transport_fuel]');
			tech('transport_rules', 'Traffic rules', techIcon(4, 3), [80, 550],
				{ 'transport_motors': true, 'code of law': true },
				'@transport accidents wound 70% fewer people<>Red means stop. Yellow means a debate.');
			tech('transport_flight', 'Aviation', techIcon(6, 1), [90, 800],
				{ 'transport_motors': true, 'sewing': true },
				'@the [transport_workshop] can build [transport_airplane]@unlocks the [transport_airfield]<>The ground was starting to feel crowded.');

			/*=====================================================================================
			TRAITS & POLICY
			=======================================================================================*/
			new G.Trait({
				name: 'transport_wanderlust',
				displayName: 'Wanderlust',
				desc: '@[wanderer]s and [scout]s explore 10% faster<>Your people keep looking at the horizon, and the horizon keeps looking back.',
				icon: techIcon(0, 0),
				cost: { 'culture': 5 },
				chance: 40,
				req: { 'transport_roads': true },
				category: 'culture',
			});
			new G.Trait({
				name: 'transport_proud_makers',
				displayName: 'Proud wheelwrights',
				desc: '@each [transport_workshop] builds vehicles 20% faster<>Every cart is signed by its maker. Some are signed twice.',
				icon: techIcon(0, 1),
				cost: { 'culture': 10 },
				chance: 60,
				req: { 'transport_wheel': true },
				category: 'culture',
			});
			new G.Policy({
				name: 'transport_focus',
				displayName: 'Transport focus',
				desc: 'Decide who goes first on the road.',
				icon: ic(1, 0),
				cost: { 'influence': 1 },
				startMode: 'balanced',
				req: { 'transport_roads': true },
				modes: {
					'balanced': { name: 'Balanced', desc: 'Goods and travelers share the way.' },
					'goods': { name: 'Goods first', desc: 'The gathering bonus from [transport_coverage] is a quarter higher, but it no longer brings [happiness].' },
					'people': { name: 'People first', desc: '[transport_coverage] brings twice as much [happiness], but the gathering bonus is a quarter lower.' },
				},
				category: 'work',
			});

			/*=====================================================================================
			CHANGES TO EXISTING UNITS
			=======================================================================================*/
			['wanderer', 'scout'].forEach(function (name) {
				G.getDict(name).effects.unshift(//first in the list, for the same reason as above
					{ type: 'mult', value: 1.2, req: { 'transport_horses': true } },
					{ type: 'mult', value: 1.1, req: { 'transport_wanderlust': true } }
				);
			});
		}
	});
})();
