/** 기하와 삼각법 40문항. 연습에만 쓴다. 형식은 parse.ts 참고 */
export const MATH_9 = String.raw`
@sat-math-1771 geometry.area-volume 1
? A rectangular picture frame has a perimeter of 30 inches and a length of 9 inches. What is its width, in inches?
*A $6$
B $12$
C $21$
D $39$
E The length and the width together make half of the perimeter, which is $30 \div 2 = 15$ inches. The width is $15 - 9 = 6$ inches. Subtracting two lengths but not dividing by 2 gives $12$.
K 가로와 세로를 더하면 둘레의 절반인 $30 \div 2 = 15$인치예요. 폭은 $15 - 9 = 6$인치예요. 길이를 두 번 빼고 2로 나누지 않으면 $12$가 나와요.
V solve(w=>2*(9+w)-30)

@sat-math-1772 geometry.area-volume 2
? A gift box is a cube with edges that are 5 inches long. How many square inches of paper are needed to cover all of its faces exactly, with no overlap?
A $25$
B $100$
C $125$ #wrong-formula
*D $150$
E Each face is a square with an area of $5 \times 5 = 25$ square inches. A cube has 6 faces, so $6 \times 25 = 150$ square inches are needed. The value $125$ is the volume.
K 한 면은 넓이가 $5 \times 5 = 25$제곱인치인 정사각형이에요. 정육면체는 면이 6개이므로 $6 \times 25 = 150$제곱인치가 필요해요. $125$는 부피예요.
V 6*5**2

@sat-math-1773 geometry.area-volume 3
? The total surface area of a cube is 96 square centimeters. What is the volume, in cubic centimeters, of the cube?
A $16$
*B $64$
C $96$ #wrong-formula
D $256$
E Each of the 6 faces has an area of $96 \div 6 = 16$ square centimeters, so each edge is $\sqrt{16} = 4$ centimeters long. The volume is $4^3 = 64$ cubic centimeters. The value $16$ is only the area of one face.
K 면 6개의 넓이는 각각 $96 \div 6 = 16$제곱센티미터이므로 모서리는 $\sqrt{16} = 4$센티미터예요. 부피는 $4^3 = 64$세제곱센티미터예요. $16$은 한 면의 넓이일 뿐이에요.
V Math.sqrt(96/6)**3

@sat-math-1774 geometry.area-volume 3
? A decorative glass ball is a sphere with a diameter of 6 centimeters. What is the volume, in cubic centimeters, of the ball? (The volume of a sphere with radius $r$ is $\frac{4}{3}\pi r^3$.)
A $12\pi$
*B $36\pi$
C $72\pi$
D $288\pi$ #radius-diameter
E The radius is half of the diameter, 3 centimeters. The volume is $\frac{4}{3}\pi(3)^3 = 36\pi$ cubic centimeters. Using the diameter as the radius gives $288\pi$.
K 반지름은 지름의 절반인 3센티미터예요. 부피는 $\frac{4}{3}\pi(3)^3 = 36\pi$세제곱센티미터예요. 지름을 반지름으로 쓰면 $288\pi$가 나와요.
V 4/3*Math.PI*27

@sat-math-1775 geometry.area-volume 4
? A rectangular floor measures 12 feet by 10 feet. A closet that measures 5 feet by 4 feet is built in one corner, so the open part of the floor is shaped like the letter L. What is the perimeter, in feet, of the open part of the floor?
A $26$
B $35$
*C $44$
D $62$
E Cutting a rectangle out of a corner replaces two outside edges with two inside edges of the same lengths. The perimeter is therefore the same as that of the whole floor, $2(12 + 10) = 44$ feet. Only the area becomes smaller.
K 모서리에서 직사각형을 잘라 내면 바깥 변 두 개가 길이가 같은 안쪽 변 두 개로 바뀌어요. 그래서 둘레는 바닥 전체의 둘레와 같은 $2(12 + 10) = 44$피트예요. 작아지는 것은 넓이뿐이에요.
V sum([12,10-4,5,4,12-5,10])

@sat-math-1776 geometry.area-volume 3
? A tent has the shape of a pyramid with a square base. Each side of the base is 6 feet long, and the tent is 10 feet high. What is the volume, in cubic feet, of the space inside the tent? (The volume of a pyramid is $\frac{1}{3}$ of the area of its base times its height.)
= 120
E The base has an area of $6 \times 6 = 36$ square feet. The volume is $\frac{1}{3}(36)(10) = 120$ cubic feet.
K 밑면의 넓이는 $6 \times 6 = 36$제곱피트예요. 부피는 $\frac{1}{3}(36)(10) = 120$세제곱피트예요.
V 6*6*10/3

@sat-math-1777 geometry.area-volume 4
? The length of a rectangle is increased by 20%, and its width is decreased by 20%. The area of the new rectangle is what percent of the area of the original rectangle?
*A 96%
B 100%
C 104%
D 120%
E If the original sides are $l$ and $w$, the new area is $(1.2l)(0.8w) = 0.96lw$, which is 96% of the original. The two changes do not cancel, because the width is cut on a rectangle that has already become longer.
K 처음 변을 $l$과 $w$라고 하면 새 넓이는 $(1.2l)(0.8w) = 0.96lw$, 곧 처음의 96%예요. 이미 길어진 직사각형에서 폭을 줄이기 때문에 두 변화는 상쇄되지 않아요.
V 1.2*.8*100

@sat-math-1778 geometry.area-volume 4
? A grain silo is made of a right circular cylinder with half of a sphere on top. The cylinder has a radius of 3 meters and a height of 10 meters, and the half sphere has the same radius. What is the total volume, in cubic meters, of the silo? (The volume of a sphere with radius $r$ is $\frac{4}{3}\pi r^3$.)
A $78\pi$
B $96\pi$
*C $108\pi$
D $126\pi$ #wrong-formula
E The cylinder has a volume of $\pi(3)^2(10) = 90\pi$. The half sphere has a volume of $\frac{1}{2} \cdot \frac{4}{3}\pi(3)^3 = 18\pi$. The total is $90\pi + 18\pi = 108\pi$ cubic meters. Adding a whole sphere gives $126\pi$.
K 원기둥의 부피는 $\pi(3)^2(10) = 90\pi$예요. 반구의 부피는 $\frac{1}{2} \cdot \frac{4}{3}\pi(3)^3 = 18\pi$예요. 합은 $90\pi + 18\pi = 108\pi$세제곱미터예요. 공 전체를 더하면 $126\pi$가 나와요.
V Math.PI*90+2/3*Math.PI*27

@sat-math-1779 geometry.area-volume 5
? Three faces of a rectangular box meet at one corner. The areas of these faces are 12, 15, and 20 square inches. What is the volume, in cubic inches, of the box?
= 60
E Let the edges at the corner be $a$, $b$, and $c$, with $ab = 12$, $ac = 15$, and $bc = 20$. Multiplying these gives $(abc)^2 = 12 \cdot 15 \cdot 20 = 3{,}600$, so the volume is $abc = 60$. The edges are 3, 4, and 5 inches.
K 한 꼭짓점의 모서리를 $a$, $b$, $c$라고 하면 $ab = 12$, $ac = 15$, $bc = 20$이에요. 모두 곱하면 $(abc)^2 = 12 \cdot 15 \cdot 20 = 3{,}600$이므로 부피는 $abc = 60$이에요. 모서리는 3, 4, 5인치예요.
V (()=>{for(const a of range(1,20))for(const b of range(1,20))for(const c of range(1,20))if(a*b===12&&a*c===15&&b*c===20)return a*b*c})()

@sat-math-1780 geometry.area-volume 5
? The length of a rectangular garden is 3 meters more than twice its width. The area of the garden is 44 square meters. What is the perimeter, in meters, of the garden?
*A $30$
B $37$
C $44$
D $60$
E If the width is $w$, then $w(2w + 3) = 44$, or $2w^2 + 3w - 44 = 0$. This factors as $(w - 4)(2w + 11) = 0$, and a width must be positive, so $w = 4$. The length is $2(4) + 3 = 11$, and the perimeter is $2(4 + 11) = 30$ meters.
K 폭을 $w$라고 하면 $w(2w + 3) = 44$, 곧 $2w^2 + 3w - 44 = 0$이에요. $(w - 4)(2w + 11) = 0$으로 인수분해되고 폭은 양수이므로 $w = 4$예요. 길이는 $2(4) + 3 = 11$이고 둘레는 $2(4 + 11) = 30$미터예요.
V (w=>2*(w+2*w+3))(solve(w=>w*(2*w+3)-44,0,50))

@sat-math-1781 geometry.lines-angles-triangles 1
? Two straight roads cross each other. One of the angles between the roads measures $128^\circ$. What is the measure, in degrees, of an angle next to it?
A $32$
*B $52$
C $64$
D $128$ #angle-relationships
E Angles that are next to each other where two lines cross form a straight line, so they add up to $180^\circ$. The angle is $180 - 128 = 52$ degrees. The angle across from the first one, not next to it, is also $128^\circ$.
K 두 직선이 만나는 곳에서 이웃한 두 각은 일직선을 이루므로 합이 $180^\circ$예요. 구하는 각은 $180 - 128 = 52$도예요. $128^\circ$와 같은 것은 이웃한 각이 아니라 마주 보는 각이에요.
V 180-128

@sat-math-1782 geometry.lines-angles-triangles 2
? Two parallel lines are cut by a third line. A pair of corresponding angles measure $(3x + 6)^\circ$ and $81^\circ$. What is the value of $x$?
A $24$
*B $25$
C $29$
D $31$ #angle-relationships
E Corresponding angles formed by parallel lines are equal, so $3x + 6 = 81$. Then $3x = 75$ and $x = 25$. Setting the sum of the angles equal to 180 gives $31$, which would be correct only for supplementary angles.
K 평행선에서 동위각은 같으므로 $3x + 6 = 81$이에요. $3x = 75$이고 $x = 25$예요. 두 각의 합을 180으로 놓으면 $31$이 나오는데, 합이 180도인 각일 때만 맞는 방법이에요.
V solve(x=>3*x+6-81)

@sat-math-1783 geometry.lines-angles-triangles 2
? A piece of land has four straight sides. Three of its interior angles measure $90^\circ$, $85^\circ$, and $110^\circ$. What is the measure, in degrees, of the fourth interior angle?
= 75
E A figure with four sides can be split into two triangles, so its interior angles add up to $2 \times 180 = 360$ degrees. The fourth angle is $360 - (90 + 85 + 110) = 75$ degrees.
K 변이 네 개인 도형은 삼각형 두 개로 나눌 수 있으므로 내각의 합은 $2 \times 180 = 360$도예요. 넷째 각은 $360 - (90 + 85 + 110) = 75$도예요.
V 360-90-85-110

@sat-math-1784 geometry.lines-angles-triangles 3
? In triangle $ABC$, sides $AB$ and $AC$ have the same length. Angle $B$ measures $(2x + 5)^\circ$, and angle $A$ measures $(3x + 30)^\circ$. What is the measure, in degrees, of angle $A$?
A $20$
B $45$
*C $90$
D $117$ #triangle-sum
E Angles $B$ and $C$ are opposite the equal sides, so both measure $(2x + 5)^\circ$. The sum is $2(2x + 5) + (3x + 30) = 7x + 40 = 180$, so $x = 20$. Angle $A$ measures $3(20) + 30 = 90$ degrees. The value $20$ is $x$, and $45$ is the measure of angle $B$.
K 각 $B$와 각 $C$는 길이가 같은 변의 맞은편 각이므로 둘 다 $(2x + 5)^\circ$예요. 합은 $2(2x + 5) + (3x + 30) = 7x + 40 = 180$이므로 $x = 20$이에요. 각 $A$는 $3(20) + 30 = 90$도예요. $20$은 $x$의 값이고 $45$는 각 $B$의 크기예요.
V 3*solve(x=>2*(2*x+5)+3*x+30-180)+30

@sat-math-1785 geometry.lines-angles-triangles 3
? The sides of a triangular kite are 5, 7, and 9 feet long. An artist makes a larger kite of exactly the same shape, and the sides of the larger kite add up to 63 feet. What is the length, in feet, of the longest side of the larger kite?
A $15$ #similarity-correspondence
B $21$
*C $27$
D $51$
E The sides of the small kite add up to $5 + 7 + 9 = 21$ feet. The larger kite is $63 \div 21 = 3$ times as large in every length, so its longest side is $3 \times 9 = 27$ feet. Scaling the shortest side gives $15$.
K 작은 연의 변을 더하면 $5 + 7 + 9 = 21$피트예요. 큰 연은 모든 길이가 $63 \div 21 = 3$배이므로 가장 긴 변은 $3 \times 9 = 27$피트예요. 가장 짧은 변에 곱하면 $15$가 나와요.
V 63*9/(5+7+9)

@sat-math-1786 geometry.lines-angles-triangles 4
? Line segments $AD$ and $BC$ cross at point $E$, and $\overline{AB}$ is parallel to $\overline{CD}$. If $AE = 6$, $ED = 9$, and $AB = 8$, what is the length of $\overline{CD}$?
= 12
E Because $\overline{AB}$ and $\overline{CD}$ are parallel, the alternate interior angles are equal, and triangles $ABE$ and $DCE$ are similar. Side $AE$ matches side $DE$, so $\frac{CD}{8} = \frac{9}{6}$, which gives $CD = 12$.
K $\overline{AB}$와 $\overline{CD}$가 평행하므로 엇각이 같고, 삼각형 $ABE$와 $DCE$는 닮았어요. 변 $AE$에 대응하는 변은 $DE$이므로 $\frac{CD}{8} = \frac{9}{6}$이고 $CD = 12$예요.
V 8*9/6

@sat-math-1787 geometry.lines-angles-triangles 4
? Two triangles are similar. A side of the smaller triangle is 3 inches long, and the matching side of the larger triangle is 5 inches long. The area of the smaller triangle is 27 square inches. What is the area, in square inches, of the larger triangle?
A $29$
B $45$ #similarity-correspondence
*C $75$
D $125$
E The lengths grow by a factor of $\frac{5}{3}$, so the area grows by a factor of $\left(\frac{5}{3}\right)^2 = \frac{25}{9}$. The larger area is $27 \cdot \frac{25}{9} = 75$ square inches. Multiplying by the length factor only once gives $45$.
K 길이가 $\frac{5}{3}$배가 되므로 넓이는 $\left(\frac{5}{3}\right)^2 = \frac{25}{9}$배가 돼요. 큰 삼각형의 넓이는 $27 \cdot \frac{25}{9} = 75$제곱인치예요. 길이의 배율을 한 번만 곱하면 $45$가 나와요.
V 27*(5/3)**2

@sat-math-1788 geometry.lines-angles-triangles 4
? Lines $m$ and $n$ are parallel, and line $m$ is above line $n$. Points $A$ and $C$ are on line $m$, with $C$ to the right of $A$. Points $B$ and $D$ are on line $n$, with $D$ to the right of $B$. Point $P$ is between the lines and to the right of both $A$ and $B$. If angle $CAP$ measures $35^\circ$ and angle $DBP$ measures $50^\circ$, what is the measure, in degrees, of angle $APB$?
A $15$
*B $85$
C $95$ #angle-relationships
D $130$
E Draw the line through $P$ parallel to $m$ and $n$. It splits angle $APB$ into two parts. By alternate interior angles, one part equals $35^\circ$ and the other equals $50^\circ$, so the whole angle is $35 + 50 = 85$ degrees.
K $P$를 지나고 $m$, $n$과 평행한 직선을 그어요. 이 직선은 각 $APB$를 둘로 나눠요. 엇각의 성질로 한쪽은 $35^\circ$, 다른 쪽은 $50^\circ$이므로 전체 각은 $35 + 50 = 85$도예요.
V (([p,q])=>Math.acos((p[0]*q[0]+p[1]*q[1])/Math.hypot(...p)/Math.hypot(...q))*180/Math.PI)([[-Math.cos(deg(35)),Math.sin(deg(35))],[-Math.cos(deg(50)),-Math.sin(deg(50))]])

@sat-math-1789 geometry.lines-angles-triangles 5
? In triangle $ABC$, angle $A$ measures $70^\circ$. The line that cuts angle $B$ in half and the line that cuts angle $C$ in half meet at point $D$ inside the triangle. What is the measure, in degrees, of angle $BDC$?
A $55$
B $110$
*C $125$
D $140$
E Angles $B$ and $C$ add up to $180 - 70 = 110$ degrees, so their halves add up to $55$ degrees. In triangle $BDC$, angle $BDC$ is $180 - 55 = 125$ degrees. The value $55$ is only the sum of the two half angles.
K 각 $B$와 각 $C$의 합은 $180 - 70 = 110$도이므로 절반끼리의 합은 $55$도예요. 삼각형 $BDC$에서 각 $BDC$는 $180 - 55 = 125$도예요. $55$는 두 절반 각을 더한 값일 뿐이에요.
V 180-(180-70)/2

@sat-math-1790 geometry.lines-angles-triangles 5
? Two sides of a triangle have lengths of 7 and 12. The length of the third side is an integer. How many different values are possible for the length of the third side?
A $11$
B $12$
*C $13$
D $15$
E The third side must be longer than $12 - 7 = 5$ and shorter than $12 + 7 = 19$. The integers from 6 through 18 satisfy both conditions, and there are $18 - 6 + 1 = 13$ of them. Including 5 and 19 gives $15$, but those lengths would make a flat line, not a triangle.
K 셋째 변은 $12 - 7 = 5$보다 길고 $12 + 7 = 19$보다 짧아야 해요. 6부터 18까지의 정수가 조건에 맞고 개수는 $18 - 6 + 1 = 13$개예요. 5와 19까지 넣으면 $15$가 되지만, 그 길이로는 삼각형이 아니라 납작한 선이 돼요.
V range(1,40).filter(s=>s+7>12&&s<19).length

@sat-math-1791 geometry.right-triangles-trig 2
? A right triangle has legs of lengths 9 and 12. What is the sine of the angle opposite the leg of length 9?
*A $\frac{3}{5}$
B $\frac{3}{4}$ #hypotenuse-identification
C $\frac{4}{5}$ #sohcahtoa-swap
D $\frac{4}{3}$
E The hypotenuse is $\sqrt{9^2 + 12^2} = 15$. Sine is the opposite side over the hypotenuse, so it is $\frac{9}{15} = \frac{3}{5}$. The value $\frac{4}{5}$ is the cosine, and $\frac{3}{4}$ is the tangent.
K 빗변은 $\sqrt{9^2 + 12^2} = 15$예요. 사인은 맞은편 변을 빗변으로 나눈 값이므로 $\frac{9}{15} = \frac{3}{5}$이에요. $\frac{4}{5}$는 코사인이고 $\frac{3}{4}$은 탄젠트예요.
V 9/Math.hypot(9,12)

@sat-math-1792 geometry.right-triangles-trig 1
? The hypotenuse of a right triangle is 10 meters long, and one leg is 6 meters long. What is the length, in meters, of the other leg?
A $4$
*B $8$
C $\sqrt{136}$ #hypotenuse-identification
D $16$
E By the Pythagorean theorem, the other leg is $\sqrt{10^2 - 6^2} = \sqrt{64} = 8$ meters. Adding the squares instead gives $\sqrt{136}$, which treats 10 as a leg.
K 피타고라스 정리로 다른 변은 $\sqrt{10^2 - 6^2} = \sqrt{64} = 8$미터예요. 제곱을 빼지 않고 더하면 $\sqrt{136}$이 나오는데, 10을 빗변이 아닌 변으로 본 것이에요.
V Math.sqrt(100-36)

@sat-math-1793 geometry.right-triangles-trig 2
? In a right triangle, both acute angles measure $45^\circ$, and each leg is 7 inches long. What is the length, in inches, of the hypotenuse?
A $\frac{7\sqrt{2}}{2}$
*B $7\sqrt{2}$
C $7\sqrt{3}$
D $14$
E The hypotenuse is $\sqrt{7^2 + 7^2} = \sqrt{98} = 7\sqrt{2}$ inches. The factor $\sqrt{3}$ belongs to triangles with angles of 30 and 60 degrees, and $14$ just adds the two legs.
K 빗변은 $\sqrt{7^2 + 7^2} = \sqrt{98} = 7\sqrt{2}$인치예요. $\sqrt{3}$배는 30도와 60도가 있는 삼각형에서 쓰고, $14$는 두 변을 그냥 더한 값이에요.
V Math.hypot(7,7)

@sat-math-1794 geometry.right-triangles-trig 3
? If $\sin 32^\circ = \cos y^\circ$ and $0 < y < 90$, what is the value of $y$?
= 58
E The sine of an acute angle equals the cosine of its complement, the angle that makes 90 degrees with it. So $y = 90 - 32 = 58$.
K 예각의 사인은 그 각과 더해서 90도가 되는 각의 코사인과 같아요. 그래서 $y = 90 - 32 = 58$이에요.
V range(1,89).find(y=>Math.abs(Math.sin(deg(32))-Math.cos(deg(y)))<1e-9)

@sat-math-1795 geometry.right-triangles-trig 3
? A right triangle has an angle that measures $30^\circ$, and its hypotenuse is 18 centimeters long. What is the length, in centimeters, of the longer leg?
A $9$ #sohcahtoa-swap
B $9\sqrt{2}$
*C $9\sqrt{3}$
D $18\sqrt{3}$
E The shorter leg, opposite the $30^\circ$ angle, is half of the hypotenuse, or 9 centimeters. The longer leg is $\sqrt{3}$ times the shorter leg, which is $9\sqrt{3}$ centimeters. The value $9$ is the shorter leg.
K $30^\circ$의 맞은편에 있는 짧은 변은 빗변의 절반인 9센티미터예요. 긴 변은 짧은 변의 $\sqrt{3}$배이므로 $9\sqrt{3}$센티미터예요. $9$는 짧은 변의 길이예요.
V 18*Math.cos(deg(30))

@sat-math-1796 geometry.right-triangles-trig 3
? A straight wheelchair ramp makes an angle of $30^\circ$ with level ground. The top of the ramp is 4 feet above the ground. How long, in feet, is the surface of the ramp?
A $2$
B $4\sqrt{3}$ #sohcahtoa-swap
*C $8$
D $8\sqrt{3}$
E The height is opposite the $30^\circ$ angle, and the ramp is the hypotenuse, so $\sin 30^\circ = \frac{4}{r}$. Since $\sin 30^\circ = \frac{1}{2}$, the ramp is $r = 8$ feet long. The value $4\sqrt{3}$ is the distance along the ground.
K 높이는 $30^\circ$의 맞은편 변이고 경사로는 빗변이므로 $\sin 30^\circ = \frac{4}{r}$예요. $\sin 30^\circ = \frac{1}{2}$이므로 경사로는 $r = 8$피트예요. $4\sqrt{3}$은 바닥을 따라 잰 거리예요.
V 4/Math.sin(deg(30))

@sat-math-1797 geometry.right-triangles-trig 4
? In right triangle $ABC$, angle $C$ is the right angle and $\tan A = \frac{2}{3}$. If $BC = 14$, what is the length of $\overline{AC}$?
A $\frac{28}{3}$ #sohcahtoa-swap
B $15$
*C $21$
D $28$
E Side $BC$ is opposite angle $A$, and side $AC$ is next to it, so $\tan A = \frac{BC}{AC}$. Then $\frac{14}{AC} = \frac{2}{3}$, which gives $AC = 21$. Turning the fraction upside down gives $\frac{28}{3}$.
K 변 $BC$는 각 $A$의 맞은편, 변 $AC$는 이웃한 변이므로 $\tan A = \frac{BC}{AC}$예요. $\frac{14}{AC} = \frac{2}{3}$에서 $AC = 21$이에요. 분수를 뒤집으면 $\frac{28}{3}$이 나와요.
V solve(x=>14/x-2/3,1,100)

@sat-math-1798 geometry.right-triangles-trig 4
? The front of a small cabin is a triangle with sides of 13 feet, 13 feet, and 10 feet. What is the area, in square feet, of the triangle?
*A $60$
B $65$ #hypotenuse-identification
C $78$
D $120$
E The height drawn to the 10-foot side cuts it into two 5-foot parts and makes right triangles with a hypotenuse of 13 feet. The height is $\sqrt{13^2 - 5^2} = 12$ feet, so the area is $\frac{1}{2}(10)(12) = 60$ square feet. Using the slanted side as the height gives $65$.
K 10피트 변에 내린 높이는 그 변을 5피트씩 나누고, 빗변이 13피트인 직각삼각형을 만들어요. 높이는 $\sqrt{13^2 - 5^2} = 12$피트이므로 넓이는 $\frac{1}{2}(10)(12) = 60$제곱피트예요. 비스듬한 변을 높이로 쓰면 $65$가 나와요.
V (s=>Math.sqrt(s*(s-13)*(s-13)*(s-10)))(18)

@sat-math-1799 geometry.right-triangles-trig 5
? A shipping box is a rectangular prism with edges of 3 feet, 4 feet, and 12 feet. What is the length, in feet, of the longest straight rod that can fit inside the box?
= 13
E The longest rod runs from one corner to the opposite corner. The diagonal of the 3-by-4 base is $\sqrt{3^2 + 4^2} = 5$ feet. With the 12-foot height it forms a right triangle, so the rod can be $\sqrt{5^2 + 12^2} = 13$ feet long.
K 가장 긴 막대는 한 꼭짓점에서 맞은편 꼭짓점까지 닿아요. 가로 3, 세로 4인 밑면의 대각선은 $\sqrt{3^2 + 4^2} = 5$피트예요. 높이 12피트와 직각삼각형을 이루므로 막대는 $\sqrt{5^2 + 12^2} = 13$피트까지 들어가요.
V Math.hypot(3,4,12)

@sat-math-1800 geometry.right-triangles-trig 5
? The diagonals of a rhombus are 16 centimeters and 30 centimeters long. What is the perimeter, in centimeters, of the rhombus? (The diagonals of a rhombus cut each other in half at right angles.)
A $46$
*B $68$
C $92$
D $136$ #hypotenuse-identification
E The diagonals cut the rhombus into four right triangles with legs of 8 and 15 centimeters. Each side of the rhombus is a hypotenuse, $\sqrt{8^2 + 15^2} = 17$ centimeters, so the perimeter is $4 \times 17 = 68$ centimeters. Using the full diagonals as legs gives $136$.
K 두 대각선은 마름모를 변이 8센티미터와 15센티미터인 직각삼각형 네 개로 나눠요. 마름모의 한 변은 빗변인 $\sqrt{8^2 + 15^2} = 17$센티미터이므로 둘레는 $4 \times 17 = 68$센티미터예요. 대각선 전체를 변으로 쓰면 $136$이 나와요.
V 4*Math.hypot(16/2,30/2)

@sat-math-1801 geometry.circles 1
? A round rug is drawn on a coordinate grid. One of its diameters runs from $(-7, 1)$ to $(-1, 1)$. At which point is the center of the rug?
*A $(-4, 1)$
B $(-3, 0)$
C $(3, 1)$
D $(4, 1)$ #circle-equation-sign
E The center is halfway between the endpoints of a diameter. The $x$-coordinate is $\frac{-7 + (-1)}{2} = -4$, and both endpoints have a $y$-coordinate of $1$, so the center is $(-4, 1)$. Losing the negative sign gives $(4, 1)$.
K 중심은 지름의 두 끝점의 한가운데예요. $x$좌표는 $\frac{-7 + (-1)}{2} = -4$이고 두 끝점의 $y$좌표가 모두 $1$이므로 중심은 $(-4, 1)$이에요. 음의 부호를 빠뜨리면 $(4, 1)$이 돼요.
V [(-7-1)/2,1]

@sat-math-1802 geometry.circles 2
? The area of a circular garden is $81\pi$ square feet. What is the circumference, in feet, of the garden?
A $9\pi$
*B $18\pi$
C $40.5\pi$
D $162\pi$ #radius-squared
E From $\pi r^2 = 81\pi$, the radius is $r = 9$ feet. The circumference is $2\pi(9) = 18\pi$ feet. Taking 81 as the radius gives $162\pi$.
K $\pi r^2 = 81\pi$에서 반지름은 $r = 9$피트예요. 원둘레는 $2\pi(9) = 18\pi$피트예요. 81을 반지름으로 보면 $162\pi$가 나와요.
V 2*Math.PI*Math.sqrt(81)

@sat-math-1803 geometry.circles 2
? Which equation represents a circle in the $xy$-plane with center $(0, 5)$ and radius $3$?
A $x^2 + (y + 5)^2 = 9$ #circle-equation-sign
B $x^2 + (y - 5)^2 = 3$ #radius-squared
C $(x - 5)^2 + y^2 = 9$
*D $x^2 + (y - 5)^2 = 9$
E The equation of a circle with center $(h, k)$ and radius $r$ is $(x - h)^2 + (y - k)^2 = r^2$. With $h = 0$, $k = 5$, and $r = 3$, it is $x^2 + (y - 5)^2 = 9$. The right side must be the radius squared.
K 중심이 $(h, k)$이고 반지름이 $r$인 원의 식은 $(x - h)^2 + (y - k)^2 = r^2$이에요. $h = 0$, $k = 5$, $r = 3$을 넣으면 $x^2 + (y - 5)^2 = 9$예요. 오른쪽에는 반지름의 제곱이 와야 해요.
V (P=>pick({A:P((x,y)=>x*x+(y+5)**2-9),B:P((x,y)=>x*x+(y-5)**2-3),C:P((x,y)=>(x-5)**2+y*y-9),D:P((x,y)=>x*x+(y-5)**2-9)}))(f=>[[3,5],[-3,5],[0,8],[0,2]].every(([x,y])=>f(x,y)===0))

@sat-math-1804 geometry.circles 3
? A lawn sprinkler sprays water over a sector of a circle with a radius of 8 meters and a central angle of $45^\circ$. What is the area, in square meters, of the lawn that the sprinkler covers?
A $2\pi$ #arc-vs-sector
*B $8\pi$
C $16\pi$
D $64\pi$
E The angle $45^\circ$ is $\frac{45}{360} = \frac{1}{8}$ of a full turn. The full circle has an area of $64\pi$, so the sector has an area of $\frac{1}{8}(64\pi) = 8\pi$ square meters. The value $2\pi$ is the length of the arc.
K $45^\circ$는 한 바퀴의 $\frac{45}{360} = \frac{1}{8}$이에요. 원 전체의 넓이가 $64\pi$이므로 부채꼴의 넓이는 $\frac{1}{8}(64\pi) = 8\pi$제곱미터예요. $2\pi$는 호의 길이예요.
V Math.PI*64*45/360

@sat-math-1805 geometry.circles 3
? What is the measure, in radians, of an angle that measures $150^\circ$?
A $\frac{2\pi}{3}$
B $\frac{3\pi}{4}$
*C $\frac{5\pi}{6}$
D $\frac{5\pi}{3}$
E Since $180^\circ$ equals $\pi$ radians, $150^\circ$ equals $\frac{150}{180}\pi = \frac{5\pi}{6}$ radians. Dividing by 90 instead of 180 gives $\frac{5\pi}{3}$.
K $180^\circ$가 $\pi$라디안이므로 $150^\circ$는 $\frac{150}{180}\pi = \frac{5\pi}{6}$라디안이에요. 180이 아니라 90으로 나누면 $\frac{5\pi}{3}$가 나와요.
V deg(150)

@sat-math-1806 geometry.circles 4
? The equation $2x^2 + 2y^2 + 16x - 12y = 22$ represents a circle in the $xy$-plane. How far is the center of the circle from the origin?
= 5
E Divide by 2 and complete the square: $x^2 + 8x + y^2 - 6y = 11$ becomes $(x + 4)^2 + (y - 3)^2 = 36$. The center is $(-4, 3)$, and its distance from the origin is $\sqrt{16 + 9} = 5$. The radius, 6, is not what the question asks for.
K 2로 나누고 완전제곱식을 만들면 $x^2 + 8x + y^2 - 6y = 11$이 $(x + 4)^2 + (y - 3)^2 = 36$이 돼요. 중심은 $(-4, 3)$이고 원점까지의 거리는 $\sqrt{16 + 9} = 5$예요. 문제가 묻는 것은 반지름 6이 아니에요.
V Math.hypot(argMin(x=>2*x*x+16*x),argMin(y=>2*y*y-12*y))

@sat-math-1807 geometry.circles 4
? In a circle with a radius of 9 inches, an arc has a length of $5\pi$ inches. What is the measure, in degrees, of the central angle of the arc?
*A $100$
B $120$
C $180$
D $200$ #arc-vs-sector
E The circumference is $2\pi(9) = 18\pi$ inches, so the arc is $\frac{5\pi}{18\pi} = \frac{5}{18}$ of the circle. The central angle is $\frac{5}{18} \times 360 = 100$ degrees.
K 원둘레는 $2\pi(9) = 18\pi$인치이므로 호는 원의 $\frac{5\pi}{18\pi} = \frac{5}{18}$예요. 중심각은 $\frac{5}{18} \times 360 = 100$도예요.
V 5/(2*9)*360

@sat-math-1808 geometry.circles 4
? Segment $AB$ is a diameter of a circle, and point $C$ is another point on the circle. If $AB = 17$ and $AC = 8$, what is the length of $\overline{BC}$?
*A $15$
B $\sqrt{353}$
C $25$
D $68$
E An angle drawn from a point on a circle to the ends of a diameter is a right angle, so triangle $ABC$ has a right angle at $C$ and hypotenuse $AB$. Then $BC = \sqrt{17^2 - 8^2} = \sqrt{225} = 15$. Adding the squares gives $\sqrt{353}$, which treats $AB$ as a leg.
K 원 위의 한 점에서 지름의 양 끝을 이은 각은 직각이므로 삼각형 $ABC$는 $C$가 직각이고 빗변이 $AB$예요. 그래서 $BC = \sqrt{17^2 - 8^2} = \sqrt{225} = 15$예요. 제곱을 더하면 $\sqrt{353}$이 나오는데, $AB$를 빗변으로 보지 않은 것이에요.
V Math.sqrt(17**2-8**2)

@sat-math-1809 geometry.circles 5
? In the $xy$-plane, the line $y = k$ touches the circle $(x - 2)^2 + (y - 3)^2 = 25$ at exactly one point. If $k$ is a positive constant, what is the value of $k$?
A $3$
B $5$
C $7$ #circle-equation-sign
*D $8$
E The circle has center $(2, 3)$ and radius 5. A horizontal line touches it only at its highest or lowest point, where $y = 3 + 5 = 8$ or $y = 3 - 5 = -2$. Since $k$ is positive, $k = 8$. Adding the radius to the $x$-coordinate of the center gives $7$.
K 원의 중심은 $(2, 3)$이고 반지름은 5예요. 가로선은 가장 높은 점이나 가장 낮은 점에서만 한 번 닿으므로 $y = 3 + 5 = 8$ 또는 $y = 3 - 5 = -2$예요. $k$는 양수이므로 $k = 8$이에요. 중심의 $x$좌표에 반지름을 더하면 $7$이 나와요.
V range(1,50).find(k=>25-(k-3)**2===0)

@sat-math-1810 geometry.circles 5
? Circle $P$ has the equation $(x - 1)^2 + (y + 2)^2 = 9$ in the $xy$-plane. Circle $Q$ has the same center as circle $P$, and its circumference is twice the circumference of circle $P$. Which equation represents circle $Q$?
A $(x - 1)^2 + (y + 2)^2 = 18$ #radius-squared
B $(x - 2)^2 + (y + 4)^2 = 9$
*C $(x - 1)^2 + (y + 2)^2 = 36$
D $(x - 1)^2 + (y + 2)^2 = 81$
E Circle $P$ has a radius of $\sqrt{9} = 3$. Doubling the circumference doubles the radius, so circle $Q$ has a radius of 6 and the right side of its equation is $6^2 = 36$. Doubling 9 gives $18$, but 9 is the radius squared, not the radius.
K 원 $P$의 반지름은 $\sqrt{9} = 3$이에요. 원둘레가 두 배이면 반지름도 두 배이므로 원 $Q$의 반지름은 6이고 식의 오른쪽은 $6^2 = 36$이에요. 9를 두 배 하면 $18$이지만, 9는 반지름이 아니라 반지름의 제곱이에요.
V (r=>pick({A:r===18,B:false,C:r===36,D:r===81}))((2*Math.sqrt(9))**2)
`;
