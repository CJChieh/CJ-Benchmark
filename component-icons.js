/* Original technical line pictograms for CJ Benchmark — 48 × 32 design grid. */
const CI={
 p:d=>'<path d="'+d+'"/>',
 r:(x,y,w,h,rx=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'"/>',
 c:(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>',
 e:(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"/>',
 l:(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'"/>'
};
const {p:cip,r:cir,c:cic,e:cie,l:cil}=CI;
const ip=()=>cip('M3 19 7 9Q24 4 41 9L45 19 39 23H29L27 29H21L19 23H9Z')+cip('M6 14H42M17 10v7m14-7v7')+cir(20,11,8,6,1);
const wheel=()=>cic(24,16,13)+cic(24,16,10)+cir(20,13,8,6,2)+cip('M14 14 20 15M34 14 28 15M23 19 21 25M25 19 27 25');
const vent=()=>cir(5,8,38,16,4)+cip('M9 12h30M9 16h30M9 20h30M24 10v12');
const display=()=>cir(7,5,34,21,2)+cip('M11 9h26v13H11zM17 27h14M15 13l4 4 5-5 5 5 4-3');
const cluster=()=>cip('M5 23V13Q7 7 15 7H33Q40 7 43 13V23Z')+cic(15,16,5)+cic(33,16,5)+cip('m15 16 3-3m15 3-2-3M22 13h4v6h-4z');
const door=(rear=false)=>cip(rear?'M7 8Q25 4 36 8L43 18 39 27H8L4 15Z':'M5 14 13 6H40L44 27H4Z')+cip('M8 15H40M9 21Q22 18 39 20M12 23h10M31 17h6');
const seatSide=()=>cip('M12 5Q9 5 9 8L13 21 16 26H37Q42 26 42 23V21H24L19 7Q18 4 12 5ZM16 26v3h23v-3')+cir(12,2,6,4,1);
const seatFront=(x=24,y=0,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+cir(-4,3,8,5,1.4)+cip('M-7 11Q-7 9-4 9H4Q7 9 7 11L9 23Q9 26 6 26H-6Q-9 26-9 23ZM-5 13v8h10v-8M-9 27h18')+'</g>';
const seats=(n)=> n===1?seatFront(24,0,1):n===2?seatFront(13,2,.92)+seatFront(35,2,.92):seatFront(9,3,.76)+seatFront(24,3,.76)+seatFront(39,3,.76);
const cabin=()=>cip('M10 3H38L45 9V23L38 29H10L3 23V9Z')+cip('M10 7h28v18H10Z')+seatFront(16,6,.47)+seatFront(32,6,.47)+cip('M13 22h22M24 8v13');
const carSide=()=>cip('M4 21 6 15 13 13 18 7H32L39 13 44 15 45 22H41M7 22H4M16 22h17M18 8l-4 6h24M27 8v6')+cic(11,22,5)+cic(38,22,5);
const carFront=(rear=false)=>cip('M5 25V16L9 12 13 5H35L39 12 43 16V25H37v3h-5v-3H16v3h-5v-3Z')+cip('M9 12H39M10 16h8v4h-8zm20 0h8v4h-8z')+(rear?cir(20,15,8,4,1)+cip('M15 22h18'):cip('M20 15h8v7h-8zM6 23h36'));
const consoleTop=()=>cip('M16 3H32L35 27 31 30H17L13 27Z')+cir(19,6,10,7,1)+cic(24,19,3)+cip('M18 25h12');
const consoleSide=()=>cip('M4 23V19L12 16 19 9H38L43 16V24H5ZM14 18H37M21 12h12')+cir(28,19,9,3,1);
const material=()=>cip('M5 10 23 3 43 10 24 18ZM5 15l19 8 19-8M5 20l19 8 19-8')+cip('m17 8 13 5m-8-7 13 5');
const grille=()=>cip('M4 9Q24 4 44 9L38 25H10Z')+cip('M11 12 14 22M17 11l3 12M24 10v13M31 11l-3 12M37 12l-3 10');
const button=shape=>cir(8,5,32,22,4)+shape;
const light=(rear=false)=>cip(rear?'M4 8 20 11H28L44 8 40 19H29L24 17 19 19H8Z':'M4 10 43 6 40 19 31 23H7Z')+cip(rear?'M9 13h10m10 0h10':'M9 13 36 10 34 17H10Z');
const spoke=()=>cic(24,16,13)+cic(24,16,9)+cic(24,16,2)+cip('M24 7v7m9 2h-7m-2 9v-7m-9-2h7M17 9l5 5m5 4 4 5m-14 0 5-5m5-4 5-5');
const compIcons={
 Interior:cabin,Exterior:carSide,CMF:material,
 IP:ip,'Door & trim':()=>door(), 'General interior':cabin,'Interior features':()=>cip('M7 7H41V25H7Z M11 11H20v10H11M27 11h10v4H27m0 4h10'), Console:consoleTop, Seating:()=>seats(2),Controls:()=>button(cic(18,16,4)+cip('M27 11h8m-8 5h8m-8 5h8')), 'Body & views':carSide,'Exterior lighting':light,'Exterior details':spoke,'CMF application':material,
 'IP & center console':ip,'IP air vents':vent,'Defroster vents':()=>cip('M6 20 12 7H36L42 20Z M15 17 18 10M24 17V9M33 17l-3-7M12 24h24'),
 'IP side covers':()=>cip('M8 8 20 5H37L42 19 36 26H11L6 17Z M11 10 22 9 29 22H14Z M34 10l3 9'),
 'Center display & UI':display,'Instrument cluster & UI':cluster,'Steering wheel':wheel,
 'Glove box':()=>cip('M7 8H41L37 26H11Z M7 12h34')+cir(20,13,8,3,1),
 'Glove box handle':()=>cip('M5 9H43V25H5Z')+cir(16,12,16,7,2)+cip('M18 17h12'),
 'Front door panel':()=>door(false),'Rear door panel':()=>door(true),'Liftgate trim panel':()=>cip('M10 5H38L44 19 39 27H9L4 19Z M8 17h32M14 21h20M20 24h8'), 'Sidewall & third-row trim':()=>cip('M4 25V13L13 5H32L42 12V25Z M12 13h23l3 9H10z M18 8h12'),
 'Speaker grille':()=>cie(24,16,19,10)+[12,18,24,30,36].map(x=>cil(x-4,21,x+4,11)).join(''),
 'Door pull handle':()=>cip('M5 18 13 8 41 11 45 17 35 23H10Z M12 17 17 13 36 14 38 17 33 19H13Z'),
 'Interior door release':()=>cip('M5 9 42 12 37 24H8Z M13 13 34 15l-4 4H15Z'),
 'Door pocket':()=>cip('M4 9 44 13 37 27H10Z M10 15l28 2-5 6H14Z'),
 'Door panel display':()=>door(false)+cir(27,10,12,7,1)+cip('M30 12h6m-6 3h4'),
 'Headliner':()=>cip('M9 3H39L45 9V24L39 29H9L3 23V9Z M11 7h26v18H11Z M16 8v16m16-16v16')+cir(20,7,8,4,1),
 'A-pillar trim':()=>cip('M6 26 20 6H40l-2 4H23L11 28Z M15 22 23 12h9'),
 'B-pillar trim':()=>cip('M4 7H44M4 27H44M20 7 18 27H29L27 7Z M5 13h11m16 0h11'),
 'C-pillar trim':()=>cip('M6 6H29L43 26H35L25 11H6Z M31 21 24 13H18'),
 'Overhead light':()=>cir(10,5,28,23,5)+cir(14,9,8,8,2)+cir(26,9,8,8,2)+cip('M18 22h12M18 25h12'),
 'Overhead grab handle':()=>cip('M5 18V11Q5 8 9 8H14L18 14H30L34 8H39Q43 8 43 11V18H35L31 23H17L13 18Z'),
 'Sun visor':()=>cir(5,7,38,18,4)+cir(20,11,14,10,1)+cip('M9 8V4h8'),
 'Door sill / scuff plate':()=>cip('M7 6 41 6 43 26H5Z M8 21h32')+cir(13,19,22,5,1)+cip('M17 21h14'),
 'Interior rearview mirror':()=>cip('M8 10 40 10 44 23 4 23Z M19 10V5h10v5M12 18l6-4m9 4 6-4'),
 'Front compartment / frunk':()=>carFront()+cip('M11 5 14 1H34l3 4M14 3h20'),
 'Luggage compartment':()=>cip('M6 25V10L13 4H35L42 10V25Z M12 13h24v10H12Z M17 16h6v7m3-7h5v7'),
 'Parcel shelf':()=>cip('M6 10 13 4H35L42 10 40 24H8Z M10 17h28M12 20h24'),
 'Full cabin interior':cabin,'Rear cabin':()=>cip('M8 3H40L44 25H4Z M9 9h30')+seatFront(15,8,.7)+seatFront(33,8,.7),
 'Vehicle key':()=>cip('M9 5 20 3 27 10 22 20H12L8 16Z M22 19l18 8-2 3-6-2-2-3-5-1Z')+cic(16,10,2.5),
 'Quarter window':()=>cip('M6 25 30 6H40V25Z M13 22 31 9h6v13z'),
 'Pedals':()=>cir(9,5,10,22,3)+cir(29,10,10,16,3)+cip('M12 9h4m-4 5h4m-4 5h4m16-5h4m-4 5h4'),
 'Ambient lighting':()=>ip()+cip('M9 20h9m12 0h9M7 5l-2-3m36 3 2-3'),
 'Interior brightwork':()=>cip('M4 21 14 11 43 7M5 25 16 15 44 11 M17 8v-5m-3 2h6m16 15v6m-3-3h6'),
 'Interior fit & finish':()=>cip('M3 7H21v18H3ZM27 7H45v18H27ZM21 10h6m-6 6h6m-6 6h6'),
 'Console panel':consoleTop,'Console side view':consoleSide,'Rear console':()=>seats(2)+cir(19,14,10,14,2),
 'Console rear end cover':()=>cip('M10 4H38l5 19-6 5H11l-6-5Z')+cir(13,8,22,8,1)+cip('M15 11h18m-18 3h18')+cir(19,19,10,5,1),
 'Handbrake':()=>cip('M5 23h36v5H5Z M13 23 35 5 39 8 24 23M31 8l5 4'),
 'Gear selector':()=>cip('M17 5Q24 1 31 5l3 8-5 4v11H19V17l-5-4Z M19 7h10v5H19'),
 'Center armrest / storage':()=>cip('M7 15 32 8 42 13V25H7Z M7 15l9 7h26M16 22V14'),
 'Storage net':()=>cip('M7 6H41L37 27H11Z M12 11l24 11m-24 0 24-11M18 10l16 15m-2-15L16 25M8 16h32'),
 'Cup holder':()=>cie(15,16,11,8)+cie(33,16,11,8)+cie(15,16,7,5)+cie(33,16,7,5),
 'Phone tray':()=>cir(5,7,38,18,3)+cir(14,9,20,14,2)+cip('m25 11-5 6h5l-2 5'),
 'Storage compartment':()=>cip('M6 9 15 5H41L44 24H7Z M6 9h33l3 15M14 14h20'),
 'Rotary infotainment controller':()=>cie(24,12,14,8)+cip('M10 12v8Q24 30 38 20v-8')+cie(24,12,9,5)+cip('M13 17v5m6-3v6m10-6v6m6-8v5'),
 'Front seats':()=>seats(2),'Second-row seats':()=>seats(2)+cip('M4 30H44M20 30h8'),'Third-row seats':()=>seats(3),
 'Seatback panel':()=>seatFront(24)+cir(19,12,10,10,2),
 'Seat adjustment':()=>seatSide()+cip('M29 14h12m-3-3 3 3-3 3M6 15V6m-3 3 3-3 3 3'),
 'Seatback display':()=>seatFront(24)+cir(17,12,14,8,1),
 'Seat belt':()=>cip('m6 24 10-10 6 6-10 10ZM22 14l11-11 7 7-11 11Z M19 17l8-8M10 25l4 4'),
 'Seat belt height adjuster':()=>cir(18,3,12,26,3)+cir(20,12,8,7,2)+cip('M24 10V5m-3 3 3-3 3 3M24 21v5m-3-3 3 3 3-3'),
 'Window switch':()=>button(cip('M15 11h17l-3 8H13Z M20 14h8')),
 'Headlight switch':()=>cic(24,16,12)+cip('M24 6v5M24 16l5-5M6 11l-3-2m3 7H2m4 5-3 2M42 11l3-2m-3 7h4m-4 5 3 2'),
 'Hazard switch':()=>button(cip('M24 9 33 23H15Z M24 14v4m0 2v1')),
 'Push-start button':()=>cic(24,16,13)+cic(24,16,9)+cip('M24 8v7M19 12a6 6 0 1 0 10 0'),
 'Steering wheel buttons':()=>wheel()+cir(11,12,6,5,1)+cir(31,12,6,5,1),
 'Center control panel buttons':()=>cir(5,5,38,22,3)+cir(9,9,30,5,1)+[12,24,36].map(x=>cic(x,21,3)).join(''),
 'EPB switch':()=>cic(24,16,11)+cip('M10 7Q3 16 10 25m28-18q7 9 0 18M21 23V10h5a4 4 0 0 1 0 8h-5'),
 'Combination switch / stalk':()=>cip('M5 19 27 10H41v10H29L5 24Z M32 10v10m5-10v10'),
 'Knob':()=>cic(24,16,11)+cic(24,16,8)+cip('M24 16l4-5M24 2v3m10 1-2 3m8 7h-3m-3 10-2-3M14 6l2 3m-8 7h3'),
 'Overall exterior':carSide,'Front view':()=>carFront(false),'Rear view':()=>carFront(true),'Side profile':carSide,
 'Front three-quarter view':()=>cip('M4 20 5 13 13 8 28 5 40 12 45 20V25H35m-8 0H15m-8 0H3Z M13 8l5 7 24-2M18 15v8M7 17h7')+cic(11,25,4)+cic(31,25,4),
 'Rear three-quarter view':()=>cip('M4 21 7 12 20 6H32L41 12 45 21V25H35m-8 0H15m-8 0H3Z M20 6l-4 9 23 1M16 15v8M7 17h7m22 1h7')+cic(11,25,4)+cic(31,25,4),
 'Roofline':()=>carSide()+cip('M13 10 17 4H33L41 11'),
 'Body side':()=>carSide()+cip('M17 17H33M27 14v7'),
 'Hood':()=>cip('M7 7H41l3 19H4Z M12 9l3 15m21-15-3 15M17 12h14'),
 'Fender':()=>cip('M4 9H44v16H35Q35 11 24 11T13 25H4Z')+cip('M15 25Q15 14 24 14T33 25'),
 'Bumper':()=>cip('M5 8Q24 4 43 8L44 24 34 27H14L4 24Z M10 17h28l-4 6H14Z'),
 'Grille':grille,'Tailgate':()=>cip('M8 4H40L44 27H4Z M12 7h24l3 10H9Z M12 21h24m-16 3h8'),
 'Headlights':()=>light(false),'Daytime running lights':()=>cip('M4 8 44 5 41 12 10 16 7 24M7 12l33-5'),
 'Taillights':()=>light(true),'Exterior signature lighting':()=>cip('M3 12h11l4 4h12l4-4h11M3 18h11l4 4h12l4-4h11'),
 'Turn signals':()=>cip('M5 6H43L38 26H10Z M12 16h24m-5-5 5 5-5 5'),
 'Wheels & rims':spoke,'Exterior mirrors':()=>cip('M7 18 13 11Q25 4 39 7L43 13 38 20 20 21 16 28H9l3-9Z M17 13 37 10'),
 'Exterior door handles':()=>cip('M5 11 43 11v12H5Z M11 14h26v5H11Z'),
 'Charging / fuel door':()=>cir(10,4,28,24,4)+cip('M20 9h10v10H20Z M22 6v3m6-3v3m-3 10v5'),
 'Air intakes':()=>cip('M5 7H43l-5 19H10Z M10 12h28M11 17h26m-24 5h22'),
 'Roof rails':()=>cip('M6 23 11 12 16 9H33l7 4 3 10M11 12 13 6H35l5 7M17 9V6m15 3V6'),
 'Spoiler':()=>cip('M4 10H44L40 15H8Z M13 15v8h5v-8m12 0v8h5v-8M4 26h40'),
 'Exterior brightwork':()=>cip('M4 18 13 9H44M4 23 15 14H44M24 5V1m-2 2h4'),
 'Exterior fit & finish':()=>cip('M4 7H22V25H4Z M26 7H44V25H26Z M22 9h4m-4 14h4'),
 'Color combinations':()=>cic(18,12,8)+cic(30,12,8)+cic(24,21,8),
 'Upholstery & materials':material,'Stitching':()=>cip('M4 6H44M4 26H44M5 16h5m5 0h5m5 0h5m5 0h5M8 12l5 8m8-8 5 8m8-8 5 8')
};
function componentIcon(name,extra=''){
 const f=compIcons[name]||compIcons['Interior features'];
 return '<svg class="component-icon '+extra+'" viewBox="0 0 48 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">'+f()+'</svg>';
}
