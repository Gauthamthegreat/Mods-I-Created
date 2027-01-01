/*
	INSTITUTIONS
	A NeverEnding Legacy mod that adds clinics, hospitals, police, courts, fire stations, schools,
	bathhouses, care homes and town halls.
	Works with Magix (magix-fix version). It does not need any other add-on.

	Load it AFTER Magix, and after any of your other mods:
		1. magixUtils.js
		2. magix.js
		3. institutions.js  (this file)

	Everything this mod adds has an id starting with civic_.

	NOTE FOR ANYONE EDITING THIS FILE: the game saves things by their order.
	Changing numbers, icons and text is safe. Adding, removing or reordering resources, units,
	unit modes, techs, traits or policies will scramble saves that already use the mod.
*/
(function () {
	//The icons are stored inside this file, so there is no image to host separately.
	var ICONS = 'iVBORw0KGgoAAAANSUhEUgAAAMAAAABgCAYAAABLwH3pAAARpUlEQVR42u1de3AV1R3+Lo1TG6k6GsHcscggXA0Z6x3EjDxkxkdGHVAxKqkOzARaURGsOqhglIcaktJMa8VRCBZptSpPIYYaisVHediITKzl4U3EiDYgpoxaoXWs3f5xOcvZc8/unnP23L17b873T3b3nj272f2+3+93Hvs7MRgYhIBEvMRa2b8UADDhswNIdffEonBfsVw/FJFyOh4Wey3dLyDb9dPXCJM8Xu9I9D5o8hNERQRFuXoBvIfihgmAFeSaiXiJdeW145wHm1ssXS8gES+xSm9ah5rbhgIAli/ZDawab+l8wYl4ibVjVzsAYHh50gqDPIl4iXX7CSe5/r447v9e3N7zyv6lgd8rqZ+uw29fWQCJeIn166nlAIB7mnZpeQGDNr/q+fuHH6RfOKpqEJT8G5tbHMevvHacVhFk2wIT8pPt4eXJ0L2BClLdPbEJgEXf/zERQwf5ybNIdffE/PaVBEBeACE/2b6naZf2F7DvsquFhKFC/oz7bG6xdItg+ZLd2slPE4cYhHPOTSIMb5Dq7oktjsO6/6zTMn5b+Olh6Xffp2sqAOB/A5u0PRsiJL99JQ9AW30Wur1BVNobOs9XjZ95Vt/2hse2zzk3Gao3+MmSwdi1rQvlIwfipds6tTwDv/Akp20AL/KzQggqAmL5M/afrg/8D048vw0Tz+/n8msbNjaLvcRYcpZnmYMdbzt7F3zKJ9DAfWZuVt8tPBT1BkENgKrRGF5Zzf3NPr5phRJ3Ut09seHlSUeI47cvLABR8usUQW+Hn9X3aif5eQO/xmy2/heW/LzQZ3hlNbBpRc7aM0V+8b6sCNz+ES8LRGJ+tg1AE0C0m5HnVstHDuRed9e2Lq0u+d26zQCAC2svkybMirXLhUnv2lkAgNRTXVWTE4PkZfXdoOINtLcBZK2+TLtApsuTB965vC60RLzE2rmhAsPGtmX8dtLgqY7zj3Q2QfRcALh94iUCd7rZs2xX1357+9X2cIk5dPCpjv2Rqze4lt1241jH/qf/+rcd97//u04pq28/v7vrxYQg6A1IiOO4dnkS7L5fPUXkhMpEX/zxjY+1POzKRF+AIahIz45bGZ5H4HWNprp7Ym4EFokpZc+9tWy+0PGle+b6Xru6qsaO/T/8oB3Llq8GANTVPyZ9rLqqJvTBMlmrH8Qb0NEA8XhuqK6qsbyihiLqB6u56X7lG/8w9YG9fU/jeu7F1hwotrdvKD0qVf+aA8XAySMBAMmvtin1Knz59EMAgFPueMyViF51nJocYm9/0d6BpXvmuoqAJj85L5kcgvZ1f45Em4O18kHIX1o2Av/4dL/W+ystGwFgO9fL06Sv7TrPsx66LC8s9OwGjY+6hds7w1rq7q0vKP+jPFHYx04e6Up23ovwCmGyVYeXCPwsfy7wyndfCpe95nunCHlOYLv1+1FlmWFX04tC19k99WYAwAeHDtvH6jo+y2jI04QmxL/px5ljFKv+djhDIHUD92LF2uW2RyB1F4X58GWtPnuuVwMxSPijs47ejj3z1+OG0qNYc6AYQ3FU6pw9B4rR545LuIZpZu0sXHTheRlWnya7F2q7zrNF8M67e9FYl+6GFhKAWz+9jhFbnijIMdkeEb8QRsQDeJ37RXuHa7zPWvtby+bj1rL5WLpnrn0e3QjOFS4YdJp44Y+/C3QtYtl9MX99zp5HqB4gjDaAahgU5FxeqCPSPsgF3tt3WLjsAIEQSATPff5Jul2b+pruJMGkM34kVc877+7FRRemLblf7M+ibuBeuw5pAbj10+vENfO6UHPbUHs+zSvzBmoNYY50NqGocoC9rRL+sI1gvzif/BalRnCYHiAboEUg0ggm5XjkL6g2ANvVlYiXWM/VpqdAsANeDutU2w+T6tJdtqqh0+Ln/wIAsNobAByfBiE2dlBYHqBs7nXYDaBM4Zw+hw4Li8Am+IXiZaVDILZ358RHJwXu9THoPW2AsDxCKG2ARY1POfZnzJwW+Yfz5o7DWuvjNYJlznNrBLMT4M45N4m6+qSjjMwxrwlguWgD6MD77/89/xvBYSLV3RN7ZmN4n1yqggzsqMwB8gLp82b/t0LzAEYAESV2VJGPHiDV3RNDc4uVDW5kDDNni3i656OHTe5s3n+25upn8xq8KQrGeBkY5BkiozKSWQEADqwan1cWwM36GStmBCBNfoJsiCAbeXXIPBUeGusaEDSdS7bDBd35jIKGQmEbjVgUCMSSX6cI6BdSetM6HOx42x6wCvK/kHpn1s5CY10Dtwz9m8rUDDaViBtUUoyQ+yeDhQST6g4pPxd68FEVk+oOhSoCqbxAN86rAACsnnd8ygBNMJWX4EZ+QljVBFPkvnj10x+sJ9AgLWra6ntZ+ca6Brpc4FmmuqaieBGVHCej44UeAgnnBSLkJ9ur57XZFpB+4TLfdHqRX0UErLUXcoHHxECEICMGvxAn1d0To0UQxPrTM3L3XXa1QwR+mQ+8yL/70i2O34e+PtoWQm8QgW9aO5r4PAz89jLlmDcRL7HeWj/H3i8eXAUAONq51j425rpHIPpiRUjPpi/hwWpv8PzonoQ2MmKXOcdPADwvIBIG+ZGfFYFKSJKIl1h/fUs88dW+vTvt7ZunLg4cksoasaIg5NeJ4sFVGF6eHsYvHlzlEIEubKhZAEA+a4MbkWUaqcQTqIZCgza/qnU27u5LtzgmJ9JT1XdfusUhAm3Wdu0cWFWPZKUTRTX3a1FUyM87lg0R6Hzog3/1tljhey+2ZOp1a/x6Ed8vDKKtv5vlZwUy9PXR2kKh2No52kQganhEvEKRX7zvh64TNmdcNMjDIqktRHtAZK0/kM7fo+oFAIAQ3+97VLY8/rlO+Bqzr09b4PqXt2gpxwNt9UONuwOIgNft7NULx3ZKuH4Ur8Pq83qJRHC0cy2KB1c5SB9V67/u9PGeZPc/t8E3XBpenrTIV1P/aVspbDii2mAl1l+H192xqx0vvfBSBtFZEXiUc3DTzguUnDAAnbsParnR5IQBwEpYMnNRiAh45Oed6/WyaWvvBpLFjYaIV1jwi+vx4AMvKz2XKx64HJ3ovSiqHID/btqv5AWI5SekJoQnVp4WgUA5y5EVItXdE8NKWG9s4BPn0JRF6LdshuexfR3HU4NPufv5jIlY7j00Oz2tvut5Hl2jY5c/KCQCWfLTIgAgLIQrHrg8EHFGT16ALc8+6HvMz7NMqoP1XG0/DH19tG87gDSCgw5MsdafFQGGjpcOe+jeNLqbmRcauZUTygpxaMoiLuHJcfKXFQcPTVe1uPwSFz6vsyNlb9/jcz0ZEYiSnyz2QFI1EiG4YfPhrxz7i789EpkwxUsEbA9QFNKY80jN9rCplOsjctEL7vipTXhaFFFCqrsndmDV+AwRyJLfawwgV+BZehnr7/QCh1yJzh4jZWdeNUB5jg8Jc0hCAno7G12i0mGZSKH3nv6tlottO/t46sWRHy+UP/fs9Ha/136W8wcnlOuU2n4mOSoyhoKEQm4iYMlP/ja26hkZJiGQCtgY3m0yomg5TwH0WzbD1+KLhD8iePS+Xzn2H/7lvUovF6vGW6LTIDKsVQStP8HzU3/j2J/Y9PPAIgDcJ8MR4jtIpVEEsvfLi+HZuN+twcsrJ5wa0UsEusifLdBtABIOkakQpBdIdUyAnZrgF/9LCxmw6DDHjfBzZ9+F0ZMXSAuXlCdCYI83tsLiiUA1DPqWPlClRwSiDV6vtoFQCMQTQVTJz3oBt3YAIT0RQpSsv+p6ZKpp4V0JxxGBjBeY0+i//lTNuLOURRC0YSwsAFYEquSXjfvZc+leIBGoNIJle4JEIdoD5DYV4pp5XY59OnPejl0TAOhfMTKoCB6Zea2/J6Umw8mIwE/EouWkskJEPeRRbQtEOfaPKngiIPONUhsfUqpTdN6R6LtSngxXCCAiANwH08iXYYb8cl6gsXV/wTy33pEXiOMN8s3qqyQLzoYIGlv3F5TB6DV5gch0DPJNcNgff8uufqiCbE+IE2loF/RH8fmObHzUH5VeIBPKhSCAoATSnYLDwCA0AZAVVABg2Ng2qK7AQkOlnny10oUg9qDLT0XxeRSpkDfoaoxB3X2uH14iXmItulvu46EZj+f34ntBl59i2zW6xyxUBRtaLxBZgoh0p/3hh0+g9CbFygLmCgoqolR3T2zG423CIpjxeBsKgfy6jV+27/mtZ+/HmMkLPe9VWADDxrYhSAikC6rZ4hLxEsfcmtGTF0T2JUa5Eazz3esySG7kBwA/EQglxhrxZJr4d36UPjbiyQpgev64dJb8QHo+fRARiHoBWeufiJdYdOY6qf8TDZ5ZIVQNB9t20/WBjCOViWAaExnyE3iJoEiU/CxW9i/FBIQ7NVbU+staliCWqP+Ln+SFASBpU4J4jGFj2wC4rz7jBzav0cbmFq3ei0f+R+ufwsOzp7mKoEiG/KNa0h/NN7bux/aAIpD9ZldkYptbqJMvoZGb9ed9wA9kTuSLJWd5egFeQ9Tvnmjrv2Lt8sjH/MUVt+Bo2/FFHB+ePc3TEwi3AbZPb8Moaj4ImRUZFllErL9HqJPxEfnoyQvs34OERp/d7LPY8+MHtD0Dstxr+ciBWupjBVE7Oz2JbUrNjQCAId8/vjBixzf6F0XUFQLR5AeQIQIvTyAsgBFPVgAtB0NvdBEEyRR93Iq9lnHs6CF1iyPSC7To7gqhLlDvzBl8D3DmkIszDw7xfk6E5ABQV/+Y0P86e0k/AKsd4tABHSEQS34CN08wZvJCsQ9iUt09MUxvc4RBW8edmd5o3R94VFg0pDHQC5r0XmKgrb9O0mcr7OGBFQFLfl8PQERgewDaGxAc+z0MbyDiBXihDtuL4VdexfqPqnSW2bpJ3gvkUgxuyEbooyME4pGflzyYiIBHfqEQyD5p+vFBLNsT0GLIcbdoIl5if6XVPetZR2+VG+78KH3/9x15Tfj/8SI/HaOPqtQvAh2xv0gIRFt/AFi2fHVWvIFqCET39hxte8HVA5Df3cgv1QZgG8RcrxCCCIK0BXSIzM/ys7/pEIHOcFEkBOr4Zhqqq2qOWejVWQuBVMcl2K5OIgI2VY0f+ZUFoKtXJ8wHF2WQ9lSQZ8Kr0+85eYVAUezy5JHfC37kVxYAb3Bs+/Q25dQc+UJS2QlwQXqFsgWVXqAgIZDbBz4yyzqJkJ8NhUQ/DhJeI2zEkxXY6hEOmbn9+nDkjKuUzjvp81ZtvUA64n6a/Lw1zkRF4DXCyxOBzJdxSlMhCOkN8dMxvls7gI7//TxhLj4Z9fIAOuN+XhIxdqE/v/9lzOSFDhGw5Je1/EohEJkKsb0XEt9r8hsRAd1L40Z+t8lxjvQiaDWfRAqIgPUEIjF/IAHoHAgrRE+Qy94Rv/p4835EP76vrqoJdI/0An/0MR0iCEJ+XwGIDoQZEeSHBeWECw5RkIEplvBBpowPL09aO3a1c1e5VMliwROBKvmFPIDfQJhBAYmiuUW7V2dFoBqru4kgCPkByY/iiQBIZjDZh8XWodtz6GxIen1YEqXwJl+QjY/iQ1+5JhEvsYISQEcdBgYGBgYaEJr7yHVqRAMDpUawCKlFRvKunLYUAHDa6acHuuHW5vTC0Qm8ZHqfDAKjTxDy79xQgZ0bKmBieoNe6QFU8M7bW8xTN4i+APxShZBMbyYeNyg4AYimCjHENyg4AXhlUROp0IjCIG8FwCM/AJxYMcFeidAPYWT9NTDIehuAZEsYPXkB7lhTY56UQUGiD6/RS8Ie+q8MTLeoQV4JgExSq0z0xfz6JwJVWJnoi5lXDTAiMMjfEGh+/ROYO/sue79z9jDzpAwKVwC8xZDXrXje3r5g0GlSlRbaWrIGvaANYGDQqwWQ9gL7A1dorL+B8QAGBvkogKBewFh/A+MBDAzyCBlTISoTfaHqBSoTfYGQF84zMNAmgGPEtSoTfbEp9TV7PAP0YBc5x63sm39aq+WGf3DSKeatGWRHAKwIKFgeFh8APMlvYBBVuBKWte48iHgJXn06YMRmkFUBiJDXkNAg3/F/Q2mYWPkML68AAAAASUVORK5CYII=';
	function iconSheet() {
		if (window.civicSheet) return window.civicSheet;//this file can run more than once per session
		var url = 'data:image/png;base64,' + ICONS;
		try {
			var raw = atob(ICONS), bytes = new Uint8Array(raw.length);
			for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
			url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));//a short link keeps the page light
		} catch (e) { }
		window.civicSheet = url;
		return url;
	}

	G.AddData({
		name: 'Institutions',
		author: 'Adele',
		desc: 'Hospitals, police stations, courts, fire stations, schools, bathhouses, care homes and town halls. Look after your people, keep the streets safe and put out fires as your settlement grows into a city. Made to be used with Magix.',
		engineVersion: 1,
		manifest: 0,
		sheets: { 'civicSheet': iconSheet() },
		func: function () {
			//Magix's second race (elves) uses different research resources, so this mod stays out of its way.
			if (G.modsByName['Elves'] || !G.dict['healer'] || !G.dict['code of law']) return;

			var S = 'civicSheet';
			var HERBS = G.dict['herbs'] ? 'herbs' : 'herb';//the game without Magix spells it differently
			var CRIME = !!(G.dict['thief'] && G.dict['prisoner'] && G.dict['prison space']);//thieves and prisoners come from Magix
			function ic(x, y) { return [x, y, S]; }
			function techIcon(x, y) { return [x, y, S, 1, 3, S]; }
			//keeps only effects whose requirements and resources exist, so content from other mods is skipped without them
			function exists(name) { return !!G.dict[name] || name.indexOf('civic_') == 0; }
			function known(effects) {
				return effects.filter(function (e) {
					for (var i in e.req) { if (!exists(i)) return false; }
					for (var i in e.from) { if (!exists(i)) return false; }
					for (var i in e.what) { if (!exists(i)) return false; }
					return true;
				});
			}

			/*=====================================================================================
			NUMBERS TO TWEAK
			=======================================================================================*/
			//how many people one building keeps safe
			var ORDER_COVER = { 'civic_night_watch': 60, 'civic_police_station': 500, 'civic_courthouse': 250 };
			var FIRE_COVER = { 'civic_fire_station': 400 };
			var FIRE_MIN_POPULATION = 500;//smaller settlements never catch fire
			var FIRE_CHANCE = 1 / 450;//per day, so about one fire every year and a half
			var FIRE_BURNS = 0.02;//share of stored building materials lost when there are no fire stations
			var FIRE_WOUNDS = 0.002;//share of adults hurt when there are no fire stations
			var ORDER_HAPPINESS = 0.05;//happiness per person per day at 100% public order
			var THIEVES_CAUGHT = { 'civic_night_watch': 0.03, 'patrol': 0.25, 'detective': 0.8 };//per building per day

			function active(me) { return me.mode && me.mode.id == 'off' ? 0 : Math.max(0, me.amount - me.idle); }
			//bonuses shared by every institution
			function boost() {
				var n = 1;
				if (G.checkPolicy('civic_public_funding') == 'on') n *= 1.25;
				if (G.has('civic_pride')) n *= 1.1;
				return n;
			}
			function institution(effects) {
				return known(effects.concat([
					{ type: 'mult', value: 1.25, req: { 'civic_public_funding': 'on' } },
					{ type: 'mult', value: 1.1, req: { 'civic_pride': true } },
				]));
			}
			//what share of the population is looked after by some buildings, from 0 to 1
			function coverage(list, extra) {
				var covered = 0, pop = G.getRes('population').amount;
				for (var i in G.unitsOwned) {
					var u = G.unitsOwned[i], per = list[u.unit.name];
					if (!per || (u.mode && u.mode.id == 'detective')) continue;
					covered += active(u) * per;
				}
				return pop > 0 ? Math.min(1, covered * boost() * (extra || 1) / pop) : 0;
			}

			/*=====================================================================================
			RESOURCES
			=======================================================================================*/
			G.resCategories['civic'] = {
				name: '<font color="#8fb4f0">Public services</font>',
				base: [],
				side: [],
			};
			new G.Res({
				name: 'civic_public_order',
				displayName: 'Public order',
				desc: 'How safe your streets feel. It starts at 50%, and goes up when enough [civic_night_watch,Night watches], [civic_police_station]s and [civic_courthouse]s look after your [population,People].//Above 50%, it makes people happier' + (CRIME ? ' and convinces some [thief,Thieves] to give up their ways' : '') + '.',
				icon: ic(2, 1),
				startWith: 50,
				fractional: true,
				category: 'civic',
				tick: function (me, tick) {
					me.hidden = !G.has('civic_watchkeeping');
					me.visible = !me.hidden;
					if (!(me.amount > 0)) me.amount = 50;//first day of a save that did not have this mod
					var style = G.checkPolicy('civic_policing_style');
					var target = 50 + 50 * coverage(ORDER_COVER, G.has('civic_detective_work') ? 1.25 : 1);
					if (G.has('civic_neighborly_spirit')) target += 10;
					if (style == 'strict') target += 10;
					if (G.getRes('happiness').amount < 0) target -= 15;
					me.amount += (Math.max(1, Math.min(100, target)) - me.amount) * 0.02;//changes slowly
					var bonus = (me.amount - 50) / 50;
					if (me.hidden || bonus <= 0) return;
					G.gain('happiness', G.getRes('population').amount * ORDER_HAPPINESS * bonus, 'public order');
					if (CRIME) {
						var calmed = G.lose('thief', randomFloor(G.getRes('thief').amount * 0.01 * bonus), 'public order');
						G.gain('adult', calmed, 'public order');
					}
				},
				getDisplayAmount: function () { return Math.round(this.amount) + '%'; },
			});
			new G.Res({
				name: 'civic_fire_safety',
				displayName: 'Fire safety',
				desc: 'How many of your [population,People] live near a [civic_fire_station].//Once you have ' + FIRE_MIN_POPULATION + ' people and know [construction], a fire will break out every now and then. Fires burn stored [archaic building materials] and [basic building materials], and leave some people [wounded]. At 100%, fires do very little harm.',
				icon: ic(3, 1),
				fractional: true,
				category: 'civic',
				tick: function (me, tick) {
					var pop = G.getRes('population').amount;
					var danger = pop >= FIRE_MIN_POPULATION && G.has('construction');
					me.hidden = !(danger || G.has('civic_fire_brigades'));
					me.visible = !me.hidden;
					var safe = coverage(FIRE_COVER);
					me.amount = safe * 100;
					if (!danger || Math.random() >= FIRE_CHANCE * (G.has('civic_fire_codes') ? 0.5 : 1)) return;

					var harm = (1 - 0.9 * safe) * (0.5 + Math.random());
					var burned = 0;
					['archaic building materials', 'basic building materials'].forEach(function (name) {
						burned += G.lose(name, G.getRes(name).amount * FIRE_BURNS * harm, 'fire');
					});
					var hurt = G.lose('adult', randomFloor(G.getRes('adult').amount * FIRE_WOUNDS * harm), 'fire');
					G.gain('wounded', hurt, 'fire');
					G.gain('happiness', -hurt * 10, 'fire');
					var text = '<b>Fire!</b> ';
					if (safe >= 0.75) text += 'Your fire crews had it under control before it could spread.';
					else if (safe > 0) text += 'Your fire crews did what they could.';
					else text += 'With nobody trained to fight it, it burned all night.';
					text += ' You lost ' + B(Math.round(burned)) + ' building materials, and ' + B(hurt) + ' ' + (hurt == 1 ? 'person was' : 'people were') + ' wounded.';
					if (!G.has('civic_fire_brigades')) text += ' Research <b>Fire brigades</b> to protect your people.';
					G.Message({ type: safe >= 0.75 ? 'good' : 'bad', text: text, icon: ic(3, 1) });
				},
				getDisplayAmount: function () { return Math.round(this.amount) + '%'; },
			});

			/*=====================================================================================
			UNITS
			=======================================================================================*/
			var already = false;
			G.unitCategories.forEach(function (c) { if (c.id == 'civic') already = true; });
			if (!already) G.unitCategories.push({ id: 'civic', name: '<font color="#8fb4f0">Institutions</font>' });

			//Turns patients back into healthy people. Like in Magix, they become elders while the elder workforce policy is on.
			function heal(who, using, repeat, chance, mode) {
				var from = {};
				from[who] = 1;
				for (var i in using) from[i] = using[i];
				return ['adult', 'elder'].map(function (into) {
					var out = {};
					out[into] = 1;
					var e = { type: 'convert', from: from, into: out, repeat: repeat, chance: chance, req: { 'elder workforce': into == 'elder' ? 'on' : 'off' } };
					if (mode) e.mode = mode;
					return e;
				});
			}
			function herbs(n) { var o = {}; o[HERBS] = n; return o; }
			function medicine(name) { var o = {}; o[name] = 1; return o; }

			new G.Unit({
				name: 'civic_clinic',
				displayName: 'Clinic',
				desc: '@treats the [sick] and the [wounded] with [' + HERBS + ']<>A few clean beds and somebody who knows what to do. Good enough for a village.',
				icon: ic(0, 0),
				cost: { 'archaic building materials': 100 },
				use: { 'worker': 3, 'land': 1, 'knapped tools': 2 },
				upkeep: { 'food': 0.5, 'water': 1 },
				effects: institution([].concat(
					heal('sick', herbs(2), 1, 0.25),
					heal('wounded', herbs(2), 1, 0.2),
					[
						{ type: 'mult', value: 1.3, req: { 'civic_nursing': true } },
						{ type: 'mult', value: 1.15, req: { 'civic_healers_oath': true } },
					]
				)),
				req: { 'civic_public_health': true },
				category: 'civic',
				priority: 5,
			});

			var hospitalEffects = [].concat(
				heal('sick', herbs(1), 2, 1, 'general'),
				heal('wounded', herbs(1), 2, 1, 'general'),
				heal('sick', herbs(1), 5, 1, 'fever'),
				heal('wounded', herbs(1), 5, 1, 'emergency'),
				[
					{ type: 'gather', what: { 'health': 10 }, notMode: 'off' },
					{ type: 'gather', what: { 'health': 15, 'happiness': 12 }, mode: 'maternity' },
					{
						type: 'function', mode: 'maternity', func: function (me) {
							if (G.checkPolicy('population control') == 'forbidden') return;
							var born = randomFloor(active(me) * 0.01 * boost());
							G.gain('baby', born, 'maternity ward');
							var thisYear = G.dict['born this year'];
							if (thisYear) thisYear.amount += born;
						}
					},
				]
			);
			//medicines from Fields & Remedies and More Medicines, when those mods are loaded before this one
			var sickMedicine = ['fever tincture', 'willow tea', 'cough syrup', 'chamomile tea'];
			var woundMedicine = ['antiseptic', 'healing salve', 'honey salve', 'yarrow dressing'];
			var usesMedicine = false;
			sickMedicine.concat(woundMedicine).forEach(function (name) {
				if (!G.dict[name]) return;
				usesMedicine = true;
				var sick = sickMedicine.indexOf(name) != -1;
				hospitalEffects = hospitalEffects.concat(
					heal(sick ? 'sick' : 'wounded', medicine(name), 1, 0.5, 'general'),
					heal(sick ? 'sick' : 'wounded', medicine(name), 1, 1, sick ? 'fever' : 'emergency')
				);
			});
			new G.Unit({
				name: 'civic_hospital',
				displayName: 'Public hospital',
				desc: '@treats many [sick] and [wounded] people at once with [' + HERBS + ']@improves [health]@choose what each hospital specializes in' + (usesMedicine ? '@treats extra patients with medicines from your other mods' : '') + '@limited to 1 per 500 [population,People]<>Whoever you are, there is a bed for you here.',
				icon: ic(1, 0),
				cost: { 'basic building materials': 600 },
				use: { 'worker': 12, 'land': 4, 'stone tools': 6 },
				upkeep: { 'food': 3, 'water': 6 },
				limitPer: { 'population': 500 },
				gizmos: true,
				modes: {
					'general': { name: 'General care', icon: ic(1, 0), desc: 'Treat both the [sick] and the [wounded].' },
					'off': G.MODE_OFF,
					'fever': { name: 'Fever ward', icon: ic(6, 2), desc: 'Only treat the [sick], but many more of them.' },
					'emergency': { name: 'Emergency ward', icon: ic(7, 2), desc: 'Only treat the [wounded], but many more of them.' },
					'maternity': { name: 'Maternity ward', icon: ic(0, 3), desc: 'Look after mothers and newborns. Improves [health] and [happiness], and a few more [baby,Babies] are born.' },
				},
				effects: institution(hospitalEffects.concat([
					{ type: 'mult', value: 1.3, req: { 'civic_nursing': true } },
					{ type: 'mult', value: 1.15, req: { 'civic_healers_oath': true } },
				])),
				req: { 'civic_hospitals': true },
				category: 'civic',
				priority: 5,
			});

			//Officers bring thieves to prison when there is room. Otherwise the thief gets a stern talking-to and goes home.
			function catchThieves(me, each) {
				if (!CRIME) return;
				var style = G.checkPolicy('civic_policing_style');
				var n = active(me) * each * boost();
				if (G.has('civic_detective_work')) n *= 1.25;
				if (style == 'strict') n *= 1.4;
				else if (style == 'community') n *= 0.75;
				n = G.lose('thief', randomFloor(Math.min(n, G.getRes('thief').amount)), 'arrest');
				if (!(n > 0)) return;
				var room = Math.max(0, G.getRes('prison space').amount - G.getRes('prisoner').amount);
				var jailed = Math.min(n, room);
				G.gain('prisoner', jailed, 'being arrested');
				G.gain('adult', n - jailed, 'let off with a warning');
			}
			function policeMood(me) {
				var style = G.checkPolicy('civic_policing_style'), n = active(me);
				if (style == 'strict') G.gain('happiness', -n * (me.unit.name == 'civic_police_station' ? 10 : 1), 'strict policing');
				else if (style == 'community') G.gain('happiness', n * (me.unit.name == 'civic_police_station' ? 5 : 0.5), 'friendly policing');
			}
			new G.Unit({
				name: 'civic_night_watch',
				displayName: 'Night watch',
				desc: '@raises [civic_public_order] for about ' + ORDER_COVER['civic_night_watch'] + ' [population,People]' + (CRIME ? '@sometimes catches a [thief,Thief]' : '') + '<>Two people, one lantern and a very loud voice.',
				icon: ic(2, 0),
				cost: { 'archaic building materials': 20 },
				use: { 'worker': 2, 'knapped tools': 2 },
				upkeep: { 'food': 0.2 },
				effects: [
					{ type: 'function', func: function (me) { catchThieves(me, THIEVES_CAUGHT['civic_night_watch']); policeMood(me); } },
				],
				req: { 'civic_watchkeeping': true },
				category: 'civic',
				priority: 5,
			});
			var policeModes = {
				'patrol': { name: 'Patrol', icon: ic(4, 2), desc: 'Walk the streets and raise [civic_public_order].' + (CRIME ? ' Officers also catch some [thief,Thieves].' : '') },
				'off': G.MODE_OFF,
			};
			if (CRIME) policeModes['detective'] = { name: 'Investigate', icon: ic(5, 1), desc: 'Track down [thief,Thieves]. Catches about three times as many, but does not raise [civic_public_order].', req: { 'civic_detective_work': true } };
			new G.Unit({
				name: 'civic_police_station',
				displayName: 'Police station',
				desc: '@raises [civic_public_order] for about ' + ORDER_COVER['civic_police_station'] + ' [population,People]' + (CRIME ? '@catches [thief,Thieves], and sends them to [prison] if there is room@works alongside your [guard]s, without needing weapons or armor' : '') + '@limited to 1 per 300 [population,People]<>Somebody is always at the desk, even at three in the morning.',
				icon: ic(3, 0),
				cost: { 'basic building materials': 400 },
				use: { 'worker': 10, 'land': 2, 'stone tools': 5 },
				upkeep: { 'food': 2 },
				limitPer: { 'population': 300 },
				gizmos: true,
				modes: policeModes,
				effects: [
					{ type: 'function', mode: 'patrol', func: function (me) { catchThieves(me, THIEVES_CAUGHT['patrol']); policeMood(me); } },
				].concat(CRIME ? [
					{ type: 'function', mode: 'detective', func: function (me) { catchThieves(me, THIEVES_CAUGHT['detective']); policeMood(me); } },
				] : []),
				req: { 'civic_policing': true },
				category: 'civic',
				priority: 5,
			});
			new G.Unit({
				name: 'civic_courthouse',
				displayName: 'Courthouse',
				desc: '@raises [civic_public_order] for about ' + ORDER_COVER['civic_courthouse'] + ' [population,People]@generates [influence]' + (CRIME ? '@helps [prisoner]s return to normal life' : '') + '@limited to 1 per 1,000 [population,People]<>Everyone gets to tell their side of the story, one at a time.',
				icon: ic(4, 0),
				cost: { 'basic building materials': 800 },
				use: { 'worker': 8, 'land': 3 },
				upkeep: { 'food': 2 },
				limitPer: { 'population': 1000 },
				effects: institution([
					{ type: 'gather', what: { 'influence': 0.1 }, req: { 'eotm': false } },
					{ type: 'gather', what: { 'influence II': 0.001 }, req: { 'eotm': true } },
				].concat(G.dict['eotm'] ? [] : [
					{ type: 'gather', what: { 'influence': 0.1 } },
				], CRIME ? [
					{ type: 'convert', from: { 'prisoner': 1 }, into: { 'adult': 1 }, chance: 0.5 },
				] : [])),
				req: { 'civic_justice': true },
				category: 'civic',
				priority: 5,
			});
			new G.Unit({
				name: 'civic_fire_station',
				displayName: 'Fire station',
				desc: '@raises [civic_fire_safety] for about ' + FIRE_COVER['civic_fire_station'] + ' [population,People], so that fires burn less and hurt fewer of them@limited to 1 per 200 [population,People]<>Buckets, ladders and the bravest people in town.',
				icon: ic(5, 0),
				cost: { 'basic building materials': 300 },
				use: { 'worker': 6, 'land': 2, 'stone tools': 3 },
				upkeep: { 'food': 1, 'water': 4 },
				limitPer: { 'population': 200 },
				effects: [],
				req: { 'civic_fire_brigades': true },
				category: 'civic',
				priority: 5,
			});
			new G.Unit({
				name: 'civic_school',
				displayName: 'School',
				desc: '@generates [insight] and [culture]@makes people a little happier@limited to 1 per 150 [population,People]<>Reading, counting, and sitting still for a whole hour.',
				icon: ic(6, 0),
				cost: { 'basic building materials': 250 },
				use: { 'worker': 3, 'land': 2 },
				upkeep: { 'food': 1 },
				limitPer: { 'population': 150 },
				effects: institution([
					{ type: 'gather', what: { 'insight': 0.1, 'culture': 0.08 }, req: { 'eotm': false } },
					{ type: 'gather', what: { 'insight II': 0.001, 'culture II': 0.001 }, req: { 'eotm': true } },
				].concat(G.dict['eotm'] ? [] : [
					{ type: 'gather', what: { 'insight': 0.1, 'culture': 0.08 } },
				], [
					{ type: 'gather', what: { 'happiness': 4 } },
					{ type: 'function', func: function (me) { G.gain('happiness', -8 * active(me), 'compulsory schooling'); }, req: { 'civic_compulsory_schooling': 'on' } },
					{ type: 'mult', value: 1.4, req: { 'civic_compulsory_schooling': 'on' } },
				])),
				req: { 'civic_schooling': true },
				category: 'civic',
				priority: 4,
			});
			new G.Unit({
				name: 'civic_bathhouse',
				displayName: 'Public bathhouse',
				desc: '@improves [health] and [happiness] using [water] and [stick]s@limited to 1 per 100 [population,People]<>Hot water, warm stones and all the latest gossip.',
				icon: ic(7, 0),
				cost: { 'archaic building materials': 150 },
				use: { 'worker': 2, 'land': 1 },
				upkeep: { 'water': 10, 'stick': 2 },
				limitPer: { 'population': 100 },
				effects: institution([
					{ type: 'gather', what: { 'health': 8, 'happiness': 5 } },
				]),
				req: { 'civic_bathing': true },
				category: 'civic',
				priority: 4,
			});
			new G.Unit({
				name: 'civic_care_home',
				displayName: 'Care home',
				desc: '@looks after orphans and [elder]s, which improves [happiness] and [health]@limited to 1 per 200 [population,People]<>The youngest and the oldest get along better than anyone expected.',
				icon: ic(0, 1),
				cost: { 'archaic building materials': 200 },
				use: { 'worker': 3, 'land': 2 },
				upkeep: { 'food': 4, 'water': 2 },
				limitPer: { 'population': 200 },
				effects: institution([
					{ type: 'gather', what: { 'happiness': 14, 'health': 5 } },
				]),
				req: { 'civic_charity': true },
				category: 'civic',
				priority: 4,
			});
			new G.Unit({
				name: 'civic_town_hall',
				displayName: 'Town hall',
				desc: '@generates [influence]@makes people happier@limited to 1 per 1,000 [population,People]<>Where every complaint is written down, stamped and carefully put away.',
				icon: ic(1, 1),
				cost: { 'basic building materials': 1000 },
				use: { 'worker': 8, 'land': 4 },
				upkeep: { 'food': 2 },
				limitPer: { 'population': 1000 },
				effects: institution([
					{ type: 'gather', what: { 'influence': 0.25 }, req: { 'eotm': false } },
					{ type: 'gather', what: { 'influence II': 0.002 }, req: { 'eotm': true } },
				].concat(G.dict['eotm'] ? [] : [
					{ type: 'gather', what: { 'influence': 0.25 } },
				], [
					{ type: 'gather', what: { 'happiness': 25 } },
				])),
				req: { 'civic_administration': true },
				category: 'civic',
				priority: 4,
			});

			/*=====================================================================================
			TECHNOLOGIES
			=======================================================================================*/
			function tech(id, name, icon, insight, req, desc, chance, category, tutorial) {
				var reqs = {};
				for (var i in req) { if (exists(i)) reqs[i] = req[i]; }
				var obj = {
					name: id, displayName: name, category: category || 'tier1', desc: desc, icon: icon,
					cost: { 'insight': insight }, req: reqs, chance: chance || 2,
				};
				if (tutorial) obj.tutorialMesg = ['tutorial', tutorial, icon.slice(0, 3)];
				new G.Tech(obj);
			}
			tech('civic_watchkeeping', 'Watchkeeping', techIcon(2, 0), 20,
				{ 'chieftains': true, 'building': true },
				'@unlocks [civic_night_watch,Night watches], which raise [civic_public_order]<>All is well! Go back to sleep!', 3, null,
				'You can now hire night watches in the Production tab. Keep an eye on Public order in your resources: the higher it is, the happier your people are.');
			tech('civic_public_health', 'Public health', techIcon(0, 0), 25,
				{ 'healing': true, 'building': true },
				'@unlocks [civic_clinic]s, which treat the [sick] and the [wounded]<>Healing works better when the patient is not lying in the mud.', 3);
			tech('civic_bathing', 'Public baths', techIcon(7, 0), 30,
				{ 'well-digging': true, 'masonry': true },
				'@unlocks [civic_bathhouse]s, which improve [health] and [happiness]');
			tech('civic_charity', 'Charity', techIcon(0, 1), 30,
				{ 'oral tradition': true, 'cities': true },
				'@unlocks [civic_care_home]s for orphans and [elder]s<>Nobody should have to grow up, or grow old, alone.');
			tech('civic_fire_brigades', 'Fire brigades', techIcon(5, 0), 35,
				{ 'construction': true, 'well-digging': true },
				'@unlocks [civic_fire_station]s, which raise [civic_fire_safety]<>Wooden houses, straw roofs and candles. What could go wrong?', 3);
			tech('civic_administration', 'Civil administration', techIcon(1, 1), 40,
				{ 'construction': true, 'code of law': true },
				'@unlocks [civic_town_hall]s, which generate [influence]@unlocks the [civic_public_funding] policy<>Somebody has to keep the list of lists.');
			tech('civic_schooling', 'Schooling', techIcon(6, 0), 45,
				{ 'construction': true, 'oral tradition': true, 'writing': true },
				'@unlocks [civic_school]s, which generate [insight] and [culture]@unlocks the [civic_compulsory_schooling] policy');
			tech('civic_policing', 'Police force', techIcon(3, 0), 50,
				{ 'civic_watchkeeping': true, 'code of law': true, 'construction': true },
				'@unlocks [civic_police_station]s, which keep the streets safe@unlocks the [civic_policing_style] policy<>A uniform, a whistle and a strong sense of duty.');
			tech('civic_justice', 'Courts of justice', techIcon(4, 0), 60,
				{ 'civic_policing': true, 'civic_administration': true },
				'@unlocks [civic_courthouse]s, which raise [civic_public_order] and generate [influence]');
			tech('civic_hospitals', 'Public hospitals', techIcon(1, 0), 65,
				{ 'civic_public_health': true, 'civic_bathing': true, 'construction': true },
				'@unlocks [civic_hospital]s, which treat many people at once and can specialize<>The first rule of a good hospital is to wash your hands. So is the second.');
			tech('civic_fire_codes', 'Fire codes', techIcon(6, 1), 70,
				{ 'civic_fire_brigades': true, 'civic_administration': true },
				'@fires break out half as often<>Rule one: no bonfires indoors.', 2, 'upgrade');
			tech('civic_nursing', 'Nursing', techIcon(4, 1), 75,
				{ 'civic_hospitals': true, 'civic_schooling': true },
				'@[civic_clinic]s and [civic_hospital]s work 30% better<>Doctors visit. Nurses stay.', 2, 'upgrade');
			tech('civic_detective_work', 'Detective work', techIcon(5, 1), 80,
				{ 'civic_policing': true, 'civic_schooling': true },
				'@[civic_night_watch,Night watches], [civic_police_station]s and [civic_courthouse]s raise [civic_public_order] for 25% more people' + (CRIME ? '@officers catch 25% more [thief,Thieves]@[civic_police_station]s can investigate, which catches even more of them' : '') + '<>The muddy footprints were the first clue.', 2, 'upgrade');

			/*=====================================================================================
			TRAITS & POLICIES
			=======================================================================================*/
			new G.Trait({
				name: 'civic_healers_oath',
				displayName: 'Healer\'s oath',
				desc: '@[civic_clinic]s and [civic_hospital]s work 15% better<>First, do no harm.',
				icon: techIcon(0, 2),
				cost: { 'culture': 5 },
				chance: 40,
				req: { 'civic_public_health': true, 'oral tradition': true },
				category: 'knowledge',
			});
			new G.Trait({
				name: 'civic_neighborly_spirit',
				displayName: 'Neighborly spirit',
				desc: '@[civic_public_order] is 10% higher<>People leave their doors open and borrow each other\'s ladders. Some even give them back.',
				icon: techIcon(2, 2),
				cost: { 'culture': 5 },
				chance: 50,
				req: { 'civic_watchkeeping': true },
				category: 'culture',
			});
			new G.Trait({
				name: 'civic_pride',
				displayName: 'Civic pride',
				desc: '@all [civic_town_hall,Institutions] work 10% better<>Everyone agrees that their town is the best one, especially compared to the next one over.',
				icon: techIcon(1, 2),
				cost: { 'culture': 10 },
				chance: 60,
				req: { 'civic_administration': true },
				category: 'culture',
			});

			new G.Policy({
				name: 'civic_public_funding',
				displayName: 'Public funding',
				desc: 'All institutions work 25% better. Uses 1 [food] per 20 [population,People] every 10 days to pay the staff; will stop if you run out.',
				icon: ic(3, 2),
				cost: { 'influence': 2 },
				startMode: 'off',
				req: { 'civic_administration': true },
				category: 'population',
			});
			new G.Policy({
				name: 'civic_policing_style',
				displayName: 'Policing style',
				desc: 'Decide how your [civic_night_watch,Night watches] and [civic_police_station]s treat people.',
				icon: ic(4, 2),
				cost: { 'influence': 1 },
				startMode: 'balanced',
				req: { 'civic_policing': true },
				modes: {
					'community': { name: 'Friendly', desc: 'Officers know everyone by name. Improves [happiness]' + (CRIME ? ', but they catch 25% fewer [thief,Thieves]' : '') + '.' },
					'balanced': { name: 'Balanced', desc: 'Officers work normally.' },
					'strict': { name: 'Strict', desc: '[civic_public_order] is 10% higher' + (CRIME ? ' and officers catch 40% more [thief,Thieves]' : '') + ', but it harms [happiness].' },
				},
				category: 'population',
			});
			new G.Policy({
				name: 'civic_compulsory_schooling',
				displayName: 'Compulsory schooling',
				desc: 'Every [child] must go to school. [civic_school]s work 40% better, but it makes people a little less happy.',
				icon: ic(5, 2),
				cost: { 'influence': 2 },
				startMode: 'off',
				req: { 'civic_schooling': true },
				category: 'population',
			});

			//pays for the public funding policy
			var orderTick = G.dict['civic_public_order'].tick;
			G.dict['civic_public_order'].tick = function (me, tick) {
				if (tick % 10 == 0 && G.checkPolicy('civic_public_funding') == 'on') {
					var price = Math.ceil(G.getRes('population').amount / 20);
					if (G.getRes('food').amount < price) {
						var funding = G.dict['civic_public_funding'];
						if (funding.l) G.setPolicyModeByName('civic_public_funding', 'off');
						else funding.mode = funding.modes['off'];//its button has not been drawn yet
					}
					else G.lose('food', price, 'public funding');
				}
				orderTick(me, tick);
			};
		}
	});
})();