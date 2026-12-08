import type { FoodId } from './types';
export function Food({id}:{id:FoodId}) {
 const y='#FFD52A', m='#A50060', c='#FFFCE8';
 const shapes: Record<FoodId, React.ReactNode> = {
 chilli:<><path fill={m} d="M24 27 Q60 12 78 38 Q80 76 13 83 Q43 61 24 27Z"/><path fill={y} d="M34 28 Q27 12 45 9 L49 17 Q38 17 44 28Z"/><path fill="none" stroke={c} d="M47 35 Q66 40 56 55"/></>,
 noodles:<><path fill={y} d="M15 48 Q50 25 85 48 L75 76 Q50 92 25 76Z"/><path fill={m} d="M12 48 Q50 34 88 48 Q50 65 12 48Z"/><path stroke={y} fill="none" d="M25 48 Q18 27 39 33 T52 43 T70 35 M34 48 Q47 18 60 38"/><path d="M49 37 L76 8 M57 40 L89 14" stroke={c}/></>,
 dumpling:<><path fill={c} d="M12 69 Q12 48 34 40 L48 18 Q56 36 68 39 Q88 48 89 69 Q54 90 12 69Z"/><path fill="none" d="M28 67 Q25 49 45 39 M48 69 L48 39 M67 67 Q70 48 55 39"/></>,
 taco:<><path fill={y} d="M10 73 Q15 16 50 18 Q86 20 91 73Z"/><path fill={m} d="M15 60 L23 44 33 48 42 32 55 45 66 35 84 56 88 73 15 73Z"/><path fill={y} d="M10 73 Q21 41 49 45 Q78 42 91 73Z"/></>,
 croissant:<><path fill={y} d="M10 68 Q8 22 43 16 Q77 9 91 65 L70 83 64 57 39 57 29 83Z"/><path fill="none" d="M24 34 L39 57 M40 17 L47 57 M61 19 L57 57 M77 34 L64 57"/></>,
 cannoli:<><path fill={y} d="M18 30 L76 20 89 63 31 79Z"/><ellipse fill={c} cx="24" cy="55" rx="15" ry="24" transform="rotate(-18 24 55)"/><path fill={c} d="M76 20 Q83 9 91 24 L96 48 Q96 61 89 63Z"/><path fill="none" d="M39 35 L72 57 M44 26 L79 46"/><circle fill={m} cx="21" cy="49" r="3"/><circle fill={m} cx="29" cy="61" r="3"/></>,
 flan:<><path fill={y} d="M28 27 L72 27 87 75 Q50 91 13 75Z"/><ellipse fill={m} cx="50" cy="27" rx="23" ry="10"/><path fill="none" d="M29 43 L24 69 M45 44 L43 75 M61 43 L65 74"/></>,
 dateCake:<><path fill={y} d="M13 41 L60 17 89 35 89 77 42 91 13 72Z"/><path fill={m} d="M13 41 L60 17 89 35 42 55Z"/><path fill="none" d="M42 55 L42 91 M13 57 L42 72 89 57"/><ellipse fill={c} cx="55" cy="35" rx="10" ry="5"/></>,
 fork:<><path fill={c} d="M36 12 L36 39 43 44 43 86 Q50 96 57 86 L57 44 64 39 64 12 M45 12 L45 34 M55 12 L55 34"/></>,
 spoon:<><path fill={c} d="M43 49 Q17 35 33 13 Q50 0 67 13 Q83 35 57 49 L57 86 Q50 96 43 86Z"/></>,
 samosa:<><path fill={y} d="M50 10 L90 79 Q52 93 10 79Z"/><path fill="none" d="M50 10 L48 67 10 79 M48 67 L90 79"/><path d="M31 54 L35 50 M64 61 L68 65"/></>,
 naan:<><path fill={c} d="M15 74 Q1 49 30 22 Q61 1 83 25 Q99 53 76 80 Q43 95 15 74Z"/><path stroke={m} d="M28 40 L36 36 M55 27 L60 33 M67 55 L75 50 M35 68 L42 63"/></>,
 lassi:<><path fill={c} d="M25 25 L75 25 66 88 34 88Z"/><ellipse fill={y} cx="50" cy="25" rx="25" ry="9"/><path d="M53 24 L67 7"/><path fill={m} d="M31 48 L70 48 67 66 34 66Z"/></>,
 lime:<><path fill={y} d="M12 68 Q50 1 88 68 Q50 94 12 68Z"/><path fill="none" d="M20 65 Q50 15 80 65Z M50 65 L50 31 M50 65 L31 48 M50 65 L69 48"/></>,
 herbs:<><path fill="none" d="M50 89 L50 22 M50 64 L22 40 M50 50 L77 25"/><path fill={y} d="M50 37 Q20 28 42 9 Q63 14 50 37 M39 57 Q8 62 12 30 Q34 26 39 57 M58 45 Q59 13 88 17 Q88 41 58 45"/></>,
 pretzel:<><path fill="none" strokeWidth="17" stroke={m} d="M24 74 Q-3 43 24 23 Q46 9 61 54 L77 76 M76 74 Q103 43 76 23 Q54 9 39 54 L23 76 Q50 88 77 76"/><path fill="none" strokeWidth="9" stroke={y} d="M24 74 Q-3 43 24 23 Q46 9 61 54 L77 76 M76 74 Q103 43 76 23 Q54 9 39 54 L23 76 Q50 88 77 76"/></>,
 baguette:<><path fill={y} d="M12 73 Q5 60 21 45 L68 10 Q86 1 93 18 Q98 30 81 43 L34 83 Q19 94 12 73Z"/><path fill="none" d="M30 43 L45 49 M45 30 L60 36 M60 18 L75 24"/></>,
 crepe:<><path fill={y} d="M12 25 Q50 6 89 25 L51 91Z"/><path fill={c} d="M12 25 Q50 42 89 25 L69 58 50 48 31 58Z"/><path stroke={m} fill="none" d="M33 34 L57 61 M49 34 L68 45"/></>,
 chaat:<><path fill={y} d="M12 48 L26 81 Q50 91 74 81 L88 48Z"/><ellipse fill={c} cx="50" cy="48" rx="38" ry="15"/><path fill={m} d="M22 45 L32 29 43 43 55 25 65 40 76 32 81 48Z"/><path stroke={y} d="M30 49 L43 45 M54 48 L67 43"/></>
 };
 return <svg viewBox="0 0 100 100" aria-hidden="true" className="food-svg"><g stroke="#3A0024" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">{shapes[id]}</g></svg>;
}
