// Valeurs moyennes pour 100 g : Nom|Protéines|Glucides|Lipides
const RAW = `Poulet filet cuit|31|0|3.6
Dinde escalope|24|0|1.5
Jambon blanc|21|1|3
Bœuf steak 5 %|21|0|5
Porc filet mignon|22|0|4
Saumon cuit|22|0|13
Cabillaud|18|0|0.7
Thon en boîte au naturel|25|0|1
Crevettes cuites|22|0|1
Tofu nature|12|2|7
œufs|13|1|10
Blanc d’œuf|11|0.7|0.2
Skyr nature|11|4|0.2
Fromage blanc 0 %|8|4|0.2
Yaourt grec 0 %|10|4|0.2
Lait demi-écrémé|3.3|4.8|1.6
Emmental|28|0|30
Mozzarella|18|1|17
Whey protéine|80|8|6
Riz blanc cuit|2.7|28|0.3
Riz complet cuit|2.6|23|0.9
Pâtes cuites|5.5|30|1.1
Quinoa cuit|4.4|21|1.9
Pommes de terre cuites|2|17|0.1
Patate douce cuite|1.6|20|0.1
Lentilles cuites|9|20|0.4
Pois chiches cuits|9|27|2.6
Flocons d’avoine|13|60|7
Pain complet|9|41|3
Galettes de riz|8|80|3
Brocoli|2.8|7|0.4
Épinards|2.9|3.6|0.4
Courgette|1.2|3.1|0.3
Haricots verts|1.8|7|0.2
Tomate|0.9|3.9|0.2
Carotte|0.9|7|0.2
Concombre|0.7|2.5|0.1
Champignons|3|2|0.3
Pomme|0.3|12|0.2
Banane|1.1|21|0.3
Orange|0.9|9|0.2
Fraises|0.7|6|0.3
Myrtilles|0.7|12|0.3
Avocat|2|9|15
Amandes|21|22|50
Noix|15|7|65
Beurre de cacahuète|25|13|50
Huile d’olive|0|0|100
Beurre|0.7|0.1|82
Chocolat noir 70 %|8|35|42
Miel|0.3|82|0`
export const FOODS = RAW.split('\n').map((l) => { const a = l.split('|'); return { n: a[0], p: +a[1], c: +a[2], l: +a[3] } }).sort((a, b) => a.n.localeCompare(b.n, 'fr'))
