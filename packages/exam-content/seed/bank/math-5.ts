/** 기하 20문항, 자료 해석 11문항. 형식은 parse.ts 참고 */
export const MATH_5 = String.raw`
@sat-math-540 geometry.area-volume 4
? The radius of a right circular cylinder is multiplied by 3, and its height is divided by 2. The volume of the new cylinder is how many times the volume of the original cylinder?
A $1.5$ #scale-factor-power
B $3$
*C $4.5$
D $9$
E The volume is $\pi r^2 h$. The new volume is $\pi (3r)^2 \cdot \frac{h}{2} = \frac{9}{2} \pi r^2 h$, which is $4.5$ times the original. The radius is squared, so multiplying it by 3 multiplies the volume by 9, not 3.
K 부피는 $\pi r^2 h$예요. 새 부피는 $\pi (3r)^2 \cdot \frac{h}{2} = \frac{9}{2} \pi r^2 h$이므로 원래의 $4.5$배예요. 반지름은 제곱하므로 3배로 하면 부피는 3배가 아니라 9배가 돼요.
V (v=>v(6,5)/v(2,10))((r,h)=>Math.PI*r*r*h)

@sat-math-541 geometry.area-volume 4
? A solid is made by removing a right circular cone from a right circular cylinder. The cylinder and the cone both have a radius of 6 centimeters and a height of 10 centimeters. The volume of the remaining solid is $k\pi$ cubic centimeters. What is the value of $k$?
= 240
E The cylinder's volume is $\pi(6)^2(10) = 360\pi$, and the cone's volume is one third of that, $120\pi$. The remaining volume is $360\pi - 120\pi = 240\pi$, so $k = 240$.
K 원기둥의 부피는 $\pi(6)^2(10) = 360\pi$이고 원뿔의 부피는 그 3분의 1인 $120\pi$예요. 남은 부피는 $360\pi - 120\pi = 240\pi$이므로 $k = 240$이에요.
V 36*10-sum(range(0,9999).map(i=>(6*(i+.5)/10000)**2))*10/10000

@sat-math-542 geometry.area-volume 5
? Two similar solids have surface areas in the ratio $9 : 25$. If the volume of the smaller solid is 54 cubic inches, what is the volume, in cubic inches, of the larger solid?
A $90$ #scale-factor-power
B $150$
C $162$
*D $250$
E Surface areas scale by the square of the length ratio, so the lengths are in the ratio $3 : 5$. Volumes scale by the cube, so the ratio is $27 : 125$. The larger volume is $54 \times \frac{125}{27} = 250$. Using the area ratio $\frac{25}{9}$ gives $150$.
K 겉넓이는 길이의 비를 제곱한 비율이므로 길이의 비는 $3 : 5$예요. 부피는 세제곱이므로 비는 $27 : 125$예요. 큰 입체의 부피는 $54 \times \frac{125}{27} = 250$이에요. 넓이의 비 $\frac{25}{9}$를 쓰면 $150$이 나와요.
V 54*Math.sqrt(25/9)**3

@sat-math-543 geometry.area-volume 5
? A square is inscribed in a circle with a radius of 6 centimeters, so that all four corners of the square are on the circle. What is the area of the square, in square centimeters?
A $36$ #radius-diameter
B $36\pi$ #wrong-formula
*C $72$
D $144$
E The diagonal of the square is a diameter of the circle, 12 centimeters. If the side is $s$, then $s^2 + s^2 = 12^2$, so $2s^2 = 144$ and the area is $s^2 = 72$. Treating the diagonal as the side gives $144$.
K 정사각형의 대각선은 원의 지름인 12센티미터예요. 한 변을 $s$라고 하면 $s^2 + s^2 = 12^2$이므로 $2s^2 = 144$, 넓이는 $s^2 = 72$예요. 대각선을 한 변으로 보면 $144$가 나와요.
V (6*Math.SQRT2)**2

@sat-math-544 geometry.area-volume 4
? A rectangular pool is 20 feet long and 12 feet wide. A path that is 2 feet wide surrounds the pool on all sides. What is the area of the path, in square feet?
A $64$
B $68$
C $128$ #wrong-formula
*D $144$
E The path adds 2 feet on each side, so the outer rectangle is $24$ by $16$, with area $24 \times 16 = 384$. Subtract the pool's area: $384 - 20 \times 12 = 384 - 240 = 144$. Multiplying the pool's perimeter by 2 gives $128$ and leaves out the four corners.
K 길은 양쪽으로 2피트씩 더해지므로 바깥 직사각형은 $24$ × $16$이고 넓이는 $24 \times 16 = 384$예요. 수영장의 넓이를 빼면 $384 - 20 \times 12 = 384 - 240 = 144$예요. 수영장 둘레에 2를 곱하면 $128$이 되어 네 모퉁이가 빠져요.
V 2*(24*2)+2*(12*2)

@sat-math-545 geometry.lines-angles-triangles 3
? In triangle $PQR$, the exterior angle at vertex $R$ measures $118^\circ$. The measure of angle $P$ is $x^\circ$, and the measure of angle $Q$ is $(x + 26)^\circ$. What is the value of $x$?
*A $46$
B $62$ #triangle-sum
C $72$
D $92$
E An exterior angle equals the sum of the two interior angles that are not next to it: $x + (x + 26) = 118$. So $2x = 92$ and $x = 46$. The value $62$ is the interior angle at $R$, and $72$ is angle $Q$.
K 외각은 이웃하지 않은 두 내각의 합과 같아요: $x + (x + 26) = 118$. 그래서 $2x = 92$, $x = 46$이에요. $62$는 $R$의 내각이고 $72$는 각 $Q$예요.
V solve(x=>x+x+26+(180-118)-180)

@sat-math-546 geometry.lines-angles-triangles 4
? Two parallel lines are cut by a transversal. Two interior angles on the same side of the transversal measure $(4x + 10)^\circ$ and $(2x + 20)^\circ$. What is the measure, in degrees, of the larger of these two angles?
A $25$
B $30$ #angle-relationships
C $70$
*D $110$
E Interior angles on the same side of the transversal are supplementary: $(4x + 10) + (2x + 20) = 180$, so $6x = 150$ and $x = 25$. The angles are $110^\circ$ and $70^\circ$, and the larger is $110$.
K 횡단선의 같은 쪽에 있는 두 내각의 합은 180도예요: $(4x + 10) + (2x + 20) = 180$이므로 $6x = 150$, $x = 25$예요. 두 각은 $110^\circ$와 $70^\circ$이고 큰 쪽은 $110$이에요.
V (x=>Math.max(4*x+10,2*x+20))(solve(x=>4*x+10+2*x+20-180))

@sat-math-547 geometry.lines-angles-triangles 2
? At the same time of day, a person who is 6 feet tall casts a shadow 4 feet long, and a tree casts a shadow 18 feet long. If the ground is level, how tall is the tree, in feet?
A $12$ #similarity-correspondence
B $20$
C $24$
*D $27$
E The sun's rays make similar triangles, so height and shadow are in the same ratio: $\frac{6}{4} = \frac{h}{18}$. So $h = 18 \times 1.5 = 27$. Reversing the ratio gives $12$.
K 햇빛이 닮은 삼각형을 만들므로 키와 그림자의 비가 같아요: $\frac{6}{4} = \frac{h}{18}$. 그래서 $h = 18 \times 1.5 = 27$이에요. 비를 뒤집으면 $12$가 나와요.
V solve(h=>h/18-6/4)

@sat-math-548 geometry.lines-angles-triangles 3
? The measures of the three angles of a triangle are in the ratio $2 : 3 : 4$. What is the measure, in degrees, of the largest angle?
= 80
E The ratio has $2 + 3 + 4 = 9$ parts, and the angles add to $180^\circ$, so each part is $20^\circ$. The largest angle is $4 \times 20 = 80$ degrees.
K 비는 $2 + 3 + 4 = 9$조각이고 각의 합은 $180^\circ$이므로 한 조각은 $20^\circ$예요. 가장 큰 각은 $4 \times 20 = 80$도예요.
V 4*solve(k=>2*k+3*k+4*k-180)

@sat-math-549 geometry.lines-angles-triangles 5
? In right triangle $ABC$, angle $C$ is the right angle. Point $D$ is on $\overline{AB}$ so that $\overline{CD}$ is perpendicular to $\overline{AB}$. If $AD = 4$ and $DB = 9$, what is the length of $\overline{CD}$?
A $5$
*B $6$
C $6.5$ #similarity-correspondence
D $36$
E The segment $\overline{CD}$ splits the triangle into two smaller triangles, $ACD$ and $CBD$, that are similar to each other. So $\frac{AD}{CD} = \frac{CD}{DB}$, which gives $CD^2 = 4 \times 9 = 36$ and $CD = 6$.
K 선분 $\overline{CD}$는 삼각형을 서로 닮은 두 작은 삼각형 $ACD$와 $CBD$로 나눠요. 그래서 $\frac{AD}{CD} = \frac{CD}{DB}$이고 $CD^2 = 4 \times 9 = 36$, $CD = 6$이에요.
V solve(h=>(16+h*h)+(81+h*h)-169,0,50)

@sat-math-550 geometry.right-triangles-trig 4
? In right triangle $ABC$, angle $C$ is the right angle. If $\tan A = \frac{5}{12}$, what is the value of $\cos B$?
*A $\frac{5}{13}$
B $\frac{5}{12}$
C $\frac{12}{13}$ #sohcahtoa-swap
D $\frac{12}{5}$
E Since $\tan A = \frac{BC}{AC} = \frac{5}{12}$, let $BC = 5$ and $AC = 12$. The hypotenuse is $\sqrt{25 + 144} = 13$. For angle $B$, the adjacent side is $BC$, so $\cos B = \frac{5}{13}$. This also equals $\sin A$, because $A$ and $B$ are complementary.
K $\tan A = \frac{BC}{AC} = \frac{5}{12}$이므로 $BC = 5$, $AC = 12$로 놓아요. 빗변은 $\sqrt{25 + 144} = 13$이에요. 각 $B$의 인접변은 $BC$이므로 $\cos B = \frac{5}{13}$예요. $A$와 $B$가 서로 여각이라 $\sin A$와도 같아요.
V Math.cos(Math.PI/2-Math.atan(5/12))

@sat-math-551 geometry.right-triangles-trig 5
? The angles $(2x + 10)^\circ$ and $(3x - 5)^\circ$ are both acute, and $\sin (2x + 10)^\circ = \cos (3x - 5)^\circ$. What is the value of $x$?
A $15$ #complementary-angles
*B $17$
C $35$
D $44$
E For acute angles, the sine of one equals the cosine of the other exactly when the angles add to $90^\circ$: $(2x + 10) + (3x - 5) = 90$. So $5x = 85$ and $x = 17$. Setting the two angles equal gives $15$.
K 두 예각에서 한 각의 사인이 다른 각의 코사인과 같으려면 두 각의 합이 $90^\circ$여야 해요: $(2x + 10) + (3x - 5) = 90$. 그래서 $5x = 85$, $x = 17$이에요. 두 각을 같게 놓으면 $15$가 나와요.
V solve(x=>Math.sin(deg(2*x+10))-Math.cos(deg(3*x-5)),2,31)

@sat-math-552 geometry.right-triangles-trig 5
? An equilateral triangle has a height of $9\sqrt{3}$ centimeters. What is the perimeter of the triangle, in centimeters?
= 54
E The height splits the triangle into two $30^\circ$-$60^\circ$-$90^\circ$ triangles. If the side is $s$, the height is $\frac{s\sqrt{3}}{2} = 9\sqrt{3}$, so $s = 18$. The perimeter is $3 \times 18 = 54$.
K 높이는 정삼각형을 $30^\circ$-$60^\circ$-$90^\circ$ 삼각형 두 개로 나눠요. 한 변이 $s$이면 높이는 $\frac{s\sqrt{3}}{2} = 9\sqrt{3}$이므로 $s = 18$이에요. 둘레는 $3 \times 18 = 54$예요.
V 3*solve(s=>s*s-(s/2)**2-243,0,100)

@sat-math-553 geometry.right-triangles-trig 4
? Right triangle $ABC$ is similar to triangle $DEF$, where $A$, $B$, and $C$ correspond to $D$, $E$, and $F$, and angle $C$ is the right angle. In triangle $ABC$, $AC = 7$ and $BC = 24$. Each side of triangle $DEF$ is 3 times as long as the corresponding side of triangle $ABC$. What is the value of $\tan D$?
A $\frac{7}{24}$ #sohcahtoa-swap
B $\frac{24}{25}$ #hypotenuse-identification
*C $\frac{24}{7}$
D $\frac{72}{7}$
E Similar triangles have equal corresponding angles, so $\tan D = \tan A = \frac{BC}{AC} = \frac{24}{7}$. Making every side 3 times as long does not change the ratio: $\frac{72}{21} = \frac{24}{7}$.
K 닮은 삼각형은 대응하는 각이 같으므로 $\tan D = \tan A = \frac{BC}{AC} = \frac{24}{7}$이에요. 모든 변이 3배가 되어도 비는 그대로예요: $\frac{72}{21} = \frac{24}{7}$.
V Math.tan(Math.atan2(24*3,7*3))

@sat-math-554 geometry.right-triangles-trig 4
? In a right triangle, one acute angle measures $60^\circ$, and the side adjacent to this angle has a length of 5. What is the area of the triangle?
A $\frac{25}{2}$
*B $\frac{25\sqrt{3}}{2}$
C $\frac{25\sqrt{3}}{4}$ #hypotenuse-identification
D $25\sqrt{3}$
E The leg opposite the $60^\circ$ angle is $5\tan 60^\circ = 5\sqrt{3}$. The two legs are the base and height, so the area is $\frac{1}{2}(5)(5\sqrt{3}) = \frac{25\sqrt{3}}{2}$.
K $60^\circ$ 각의 대변은 $5\tan 60^\circ = 5\sqrt{3}$이에요. 직각을 낀 두 변이 밑변과 높이이므로 넓이는 $\frac{1}{2}(5)(5\sqrt{3}) = \frac{25\sqrt{3}}{2}$예요.
V 5*5*Math.tan(deg(60))/2

@sat-math-555 geometry.circles 4
? In the $xy$-plane, the points $(-2, 1)$ and $(6, 7)$ are the endpoints of a diameter of a circle. Which equation represents the circle?
*A $(x - 2)^2 + (y - 4)^2 = 25$
B $(x + 2)^2 + (y + 4)^2 = 25$ #circle-equation-sign
C $(x - 2)^2 + (y - 4)^2 = 100$ #radius-squared
D $(x - 4)^2 + (y - 3)^2 = 25$
E The center is the midpoint: $\left(\frac{-2 + 6}{2}, \frac{1 + 7}{2}\right) = (2, 4)$. The diameter is $\sqrt{8^2 + 6^2} = 10$, so the radius is $5$ and $r^2 = 25$. The equation is $(x - 2)^2 + (y - 4)^2 = 25$.
K 중심은 두 점의 중점이에요: $\left(\frac{-2 + 6}{2}, \frac{1 + 7}{2}\right) = (2, 4)$. 지름은 $\sqrt{8^2 + 6^2} = 10$이므로 반지름은 $5$, $r^2 = 25$예요. 식은 $(x - 2)^2 + (y - 4)^2 = 25$예요.
V (t=>pick({A:t((x,y)=>(x-2)**2+(y-4)**2-25),B:t((x,y)=>(x+2)**2+(y+4)**2-25),C:t((x,y)=>(x-2)**2+(y-4)**2-100),D:t((x,y)=>(x-4)**2+(y-3)**2-25)}))(f=>[[-2,1],[6,7],[-1,8],[5,0]].every(([x,y])=>f(x,y)===0))

@sat-math-556 geometry.circles 5
? The equation $x^2 + y^2 - 10x + 4y = k$, where $k$ is a constant, defines a circle with a radius of 7 in the $xy$-plane. What is the value of $k$?
A $-22$ #radius-squared
*B $20$
C $49$
D $78$
E Complete the square: $(x - 5)^2 + (y + 2)^2 = k + 25 + 4$. The right side is $r^2 = 49$, so $k + 29 = 49$ and $k = 20$. Using $7$ instead of $7^2$ gives $-22$.
K 완전제곱식을 만들면 $(x - 5)^2 + (y + 2)^2 = k + 25 + 4$예요. 오른쪽이 $r^2 = 49$이므로 $k + 29 = 49$, $k = 20$이에요. $7^2$ 대신 $7$을 쓰면 $-22$가 나와요.
V (5+7)**2+(-2)**2-10*(5+7)+4*-2

@sat-math-557 geometry.circles 3
? A circle has a radius of 12 inches. What is the length, in inches, of an arc with a central angle of $\frac{5\pi}{6}$ radians?
A $\frac{5\pi}{72}$
B $\frac{5\pi}{6}$
*C $10\pi$
D $60\pi$ #arc-vs-sector
E When the angle is in radians, arc length is $r\theta = 12 \cdot \frac{5\pi}{6} = 10\pi$. The value $60\pi$ is the area of the sector, $\frac{1}{2}r^2\theta$.
K 각이 라디안일 때 호의 길이는 $r\theta = 12 \cdot \frac{5\pi}{6} = 10\pi$예요. $60\pi$는 부채꼴의 넓이 $\frac{1}{2}r^2\theta$예요.
V 150/360*2*Math.PI*12

@sat-math-558 geometry.circles 4
? Line $t$ is tangent to a circle with center $O$ at point $P$. Point $Q$ is on line $t$, and $OQ = 13$. If the radius of the circle is 5, what is the length of $\overline{PQ}$?
= 12
E A tangent line is perpendicular to the radius at the point of tangency, so triangle $OPQ$ has a right angle at $P$ and hypotenuse $OQ$. Then $PQ = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$.
K 접선은 접점에서 반지름과 수직이에요. 그래서 삼각형 $OPQ$는 $P$가 직각이고 빗변은 $OQ$예요. $PQ = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$예요.
V solve(q=>q*q+25-169,0,50)

@sat-math-559 geometry.circles 3
? Which point $(x, y)$ lies on the circle with equation $(x - 3)^2 + (y + 2)^2 = 20$ in the $xy$-plane?
A $(3, -2)$
B $(-7, 0)$ #circle-equation-sign
*C $(7, 0)$
D $(23, -2)$ #radius-squared
E Substitute each point. For $(7, 0)$: $(7 - 3)^2 + (0 + 2)^2 = 16 + 4 = 20$ ✓. The point $(3, -2)$ is the center, which is not on the circle.
K 점을 하나씩 대입해요. $(7, 0)$은 $(7 - 3)^2 + (0 + 2)^2 = 16 + 4 = 20$ ✓이에요. $(3, -2)$는 중심이라 원 위에 있지 않아요.
V (t=>pick({A:t(3,-2),B:t(-7,0),C:t(7,0),D:t(23,-2)}))((x,y)=>(x-3)**2+(y+2)**2===20)

@sat-math-560 psda.ratios-rates 4
? A stone tile is a rectangular block that is 40 centimeters long, 25 centimeters wide, and 2 centimeters thick. The stone has a density of 2.7 grams per cubic centimeter. What is the mass of the tile, in kilograms? (1 kilogram = 1,000 grams)
= 5.4 ; 27/5
E The volume is $40 \times 25 \times 2 = 2000$ cubic centimeters. The mass is $2000 \times 2.7 = 5400$ grams. Divide by 1,000 to change grams to kilograms: $5.4$ kilograms.
K 부피는 $40 \times 25 \times 2 = 2000$세제곱센티미터예요. 질량은 $2000 \times 2.7 = 5400$그램이에요. 그램을 킬로그램으로 바꾸려면 1,000으로 나눠요: $5.4$킬로그램.
V .4*.25*.02*2700

@sat-math-561 psda.ratios-rates 5
? One gallon of a certain paint covers 12 square yards. How many gallons are needed to cover a floor with an area of 432 square feet? (1 yard = 3 feet)
*A $4$
B $12$ #unit-conversion
C $36$
D $108$
E One square yard is $3 \times 3 = 9$ square feet, so the floor is $432 \div 9 = 48$ square yards. Then $48 \div 12 = 4$ gallons. Dividing by 3 instead of 9 treats an area like a length and gives $12$.
K 1제곱야드는 $3 \times 3 = 9$제곱피트이므로 바닥은 $432 \div 9 = 48$제곱야드예요. 그래서 $48 \div 12 = 4$갤런이에요. 9가 아니라 3으로 나누면 넓이를 길이처럼 다루게 되어 $12$가 나와요.
V 432/(12*3*3)

@sat-math-562 psda.percentages 4
? The number $a$ is 40% of the positive number $b$, and $b$ is 150% of the positive number $c$. The number $a$ is what percent of $c$?
A 26.7%
*B 60%
C 110% #successive-percents-add
D 190%
E Write the percents as factors: $a = 0.40b$ and $b = 1.50c$, so $a = 0.40(1.50c) = 0.60c$. So $a$ is 60% of $c$. Percents of different amounts are multiplied, not added or subtracted.
K 퍼센트를 인수로 써요: $a = 0.40b$, $b = 1.50c$이므로 $a = 0.40(1.50c) = 0.60c$예요. 그래서 $a$는 $c$의 60%예요. 기준이 다른 퍼센트는 더하거나 빼지 않고 곱해요.
V (c=>{const b=c*150/100,a=b*40/100;return a/c*100})(200)

@sat-math-563 psda.percentages 5
? A store reduces the price of a backpack by 25%. An 8% sales tax is then added to the reduced price, and the customer pays \$48.60 in total. What was the original price of the backpack, in dollars, before the discount and tax?
A $56.25$ #percent-of-wrong-base
B $58.55$ #successive-percents-add
*C $60.00$
D $65.61$
E Let $p$ be the original price: $p(0.75)(1.08) = 48.60$. Undo the tax first: $48.60 \div 1.08 = 45$. Then undo the discount: $45 \div 0.75 = 60$. The two percents apply to different amounts, so they cannot be combined into one 17% discount.
K 원래 가격을 $p$라고 하면 $p(0.75)(1.08) = 48.60$이에요. 먼저 세금을 되돌리면 $48.60 \div 1.08 = 45$, 그다음 할인을 되돌리면 $45 \div 0.75 = 60$이에요. 두 퍼센트는 기준이 달라서 17% 할인 하나로 합칠 수 없어요.
V solve(p=>p*.75*1.08-48.6,0,200)

@sat-math-564 psda.probability 5
? In a school club, 60% of the members are juniors and the rest are seniors. Of the juniors, 25% play chess. Of the seniors, 40% play chess. If one of the members who plays chess is chosen at random, what is the probability that the member is a junior?
A $\frac{3}{20}$ #wrong-denominator
B $\frac{1}{4}$
C $\frac{15}{29}$
*D $\frac{15}{31}$
E Imagine 100 members: 60 juniors and 40 seniors. The chess players are $0.25(60) = 15$ juniors and $0.40(40) = 16$ seniors, or 31 in all. The choice is made only among those 31, so the probability is $\frac{15}{31}$. Dividing by all 100 members gives $\frac{3}{20}$.
K 회원이 100명이라고 생각해요. junior가 60명, senior가 40명이에요. 체스를 두는 사람은 junior $0.25(60) = 15$명과 senior $0.40(40) = 16$명으로 모두 31명이에요. 이 31명 중에서만 고르므로 확률은 $\frac{15}{31}$이에요. 전체 100명으로 나누면 $\frac{3}{20}$이 나와요.
V (.6*.25)/(.6*.25+.4*.4)

@sat-math-565 psda.probability 4
? On each day of a two-day trip, the probability of rain is 0.3, and the weather on the two days is independent. What is the probability that it rains on at least one of the two days?
A $0.09$ #and-vs-or
B $0.42$
C $0.49$ #complement
*D $0.51$
E "At least one day" is the opposite of "no rain on either day." The probability of no rain on both days is $0.7 \times 0.7 = 0.49$, so the probability of rain on at least one day is $1 - 0.49 = 0.51$. The value $0.09$ is the probability of rain on both days.
K "At least one day"의 반대는 "이틀 모두 비가 오지 않음"이에요. 이틀 모두 비가 오지 않을 확률은 $0.7 \times 0.7 = 0.49$이므로, 적어도 하루 비가 올 확률은 $1 - 0.49 = 0.51$이에요. $0.09$는 이틀 모두 비가 올 확률이에요.
V .3*.3+2*.3*.7

@sat-math-566 psda.one-var-data 4
? Data set $X$ consists of the values $10, 12, 14, 16, 18$. Data set $Y$ is made by adding $5$ to each value in data set $X$. Which statement correctly compares the two data sets?
A The mean and the standard deviation of $Y$ are both greater than those of $X$. #spread-vs-center
B The mean of $Y$ is equal to the mean of $X$, and the standard deviation of $Y$ is greater.
C The means are equal, and the standard deviations are equal.
*D The mean of $Y$ is greater than the mean of $X$, and the standard deviations are equal.
E Adding $5$ to every value moves the whole data set up by 5, so the mean goes from $14$ to $19$. The distances between the values do not change, so the spread, measured by the standard deviation, stays the same.
K 모든 값에 $5$를 더하면 자료 전체가 5만큼 옮겨 가므로 평균이 $14$에서 $19$로 커져요. 값들 사이의 거리는 그대로라서 퍼진 정도인 표준편차(standard deviation)는 변하지 않아요.
V (()=>{const s=v=>Math.sqrt(mean(v.map(x=>(x-mean(v))**2)));const X=[10,12,14,16,18],Y=X.map(x=>x+5);const m=mean(Y)-mean(X),d=s(Y)-s(X);return pick({A:m>0&&d>1e-9,B:m===0&&d>1e-9,C:m===0&&Math.abs(d)<1e-9,D:m>0&&Math.abs(d)<1e-9})})()

@sat-math-567 psda.two-var-data 3
| Hours, $x$ | Number of cells, $y$ |
|---|---|
| 0 | 100 |
| 1 | 151 |
| 2 | 224 |
| 3 | 338 |
| 4 | 506 |
? The table shows the number of cells in a sample at five different times. Which type of function best models the relationship between $x$ and $y$?
A Decreasing linear
B Increasing linear
C Decreasing exponential
*D Increasing exponential
E The values go up, so the function is increasing. The differences between rows, 51, 73, 114, and 168, are not close to equal, so a line does not fit well. The ratios are all about $1.5$, which is the pattern of exponential growth.
K 값이 커지므로 증가하는 함수예요. 줄 사이의 차이는 51, 73, 114, 168로 비슷하지 않아서 직선은 잘 맞지 않아요. 비는 모두 약 $1.5$이고, 이것이 지수적으로 증가하는 모양이에요.
V (v=>{const r=v.slice(1).map((y,i)=>y/v[i]),d=v.slice(1).map((y,i)=>y-v[i]);const flat=a=>Math.max(...a)/Math.min(...a)<1.05;return pick({A:d.every(x=>x<0)&&flat(d),B:d.every(x=>x>0)&&flat(d),C:r.every(x=>x<1)&&flat(r),D:r.every(x=>x>1)&&flat(r)})})([100,151,224,338,506])

@sat-math-568 psda.two-var-data 4
? The line of best fit for a data set is $y = -1.2x + 50$. For the data point with $x = 15$, the residual (actual minus predicted) is $-2.6$. What is the actual $y$-value of this data point?
*A $29.4$
B $32$
C $34.6$ #residual-sign
D $47.4$
E The predicted value is $-1.2(15) + 50 = 32$. Since the residual is actual minus predicted, the actual value is $32 + (-2.6) = 29.4$. A negative residual means the point is below the line.
K 예측값은 $-1.2(15) + 50 = 32$예요. 잔차는 실제값에서 예측값을 뺀 것이므로 실제값은 $32 + (-2.6) = 29.4$예요. 잔차가 음수이면 점이 직선 아래에 있어요.
V solve(a=>a-(-1.2*15+50)+2.6)

@sat-math-569 psda.inference 5
? A town has 8,000 adult residents. In a random sample of these residents, 35% said they use the town's recycling center, with a margin of error of 3 percentage points. Based on these results, which is the most appropriate conclusion about the number of the town's adult residents who use the recycling center?
A It is exactly 2,800. #margin-as-certainty
B It is plausibly between 2,797 and 2,803.
*C It is plausibly between 2,560 and 3,040.
D It is certainly greater than 2,800.
E The plausible percents are $35 - 3 = 32$ and $35 + 3 = 38$. Apply them to the population: $0.32 \times 8000 = 2560$ and $0.38 \times 8000 = 3040$. The margin of error is 3 percentage points, not 3 people, and it never gives an exact or certain value.
K 그럴듯한 퍼센트는 $35 - 3 = 32$에서 $35 + 3 = 38$까지예요. 모집단에 적용하면 $0.32 \times 8000 = 2560$명에서 $0.38 \times 8000 = 3040$명이에요. 오차 범위는 3명이 아니라 3퍼센트포인트이고, 정확한 값이나 확실한 값을 주지 않아요.
V pick({A:false,B:Math.round(.32*8000)===2797,C:Math.round(.32*8000)===2560&&Math.round(.38*8000)===3040,D:false})

@sat-math-570 psda.statistical-claims 4
? A farm has 600 apple trees. A scientist wants to find out whether a new spray causes the farm's apple trees to produce more apples. Which study design would best support a conclusion about cause and effect for the farm's trees?
A Spray the 60 trees that are easiest to reach, and compare them with the other trees. #causation-without-random-assignment
*B Randomly select 60 trees, randomly assign 30 of them to be sprayed, and compare the two groups of 30.
C Randomly select 60 trees, spray all of them, and count their apples. #confuses-assignment-and-sampling
D Survey a random sample of other farmers who already use the spray about how many apples their trees produce. #generalization-without-random-sample
E Random assignment to spray or no spray makes the two groups alike in other ways, so a difference can be credited to the spray. Random selection lets the result apply to all the farm's trees. A design with no comparison group cannot show that the spray made a difference.
K 뿌리는 나무와 뿌리지 않는 나무를 무작위로 배정하면 두 집단의 다른 조건이 비슷해져서 차이를 스프레이의 효과로 볼 수 있어요. 무작위로 뽑으면 결과를 농장의 모든 나무에 적용할 수 있어요. 비교 집단이 없는 설계로는 스프레이가 차이를 만들었는지 알 수 없어요.
V hand
`;
