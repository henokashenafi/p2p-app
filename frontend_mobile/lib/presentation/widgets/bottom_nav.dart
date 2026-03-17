import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';

class BottomNav extends StatelessWidget {
  const BottomNav({super.key});

  @override
  Widget build(BuildContext context) {
    final location = GoRouterState.of(context).uri.toString();

    // Define items to match the Next.js logic but with Flutter routes
    final navItems = [
      {'href': '/', 'label': 'Home', 'icon': LucideIcons.home},
      {'href': '/trade', 'label': 'Trades', 'icon': LucideIcons.search},
      {'href': '/chat', 'label': 'Messages', 'icon': LucideIcons.messageSquare},
      {'href': '/profile', 'label': 'Profile', 'icon': LucideIcons.user},
    ];

    int activeIndex = navItems.indexWhere((item) => item['href'] == location);
    if (activeIndex == -1) activeIndex = 0;

    return Container(
      height: 80,
      width: double.infinity,
      color: Colors.transparent,
      child: Stack(
        children: [
          // Subtle Glow Effect (Matches gold glow)
          Positioned(
            bottom: 0,
            left: 0,
            right: 0,
            child: Container(
              height: 60,
              decoration: BoxDecoration(
                boxShadow: [
                  BoxShadow(
                    color: const Color(0xFFD4AF37).withOpacity(0.05),
                    blurRadius: 40,
                    spreadRadius: 10,
                  ),
                ],
              ),
            ),
          ),

          // SVG background equivalent
          TweenAnimationBuilder<double>(
            tween: Tween<double>(begin: 0, end: activeIndex.toDouble()),
            duration: const Duration(milliseconds: 500),
            curve: Curves.easeOut,
            builder: (context, value, child) {
              return CustomPaint(
                size: Size(MediaQuery.of(context).size.width, 80),
                painter: DynamicNotchPainter(
                  activeIndex: value,
                  itemCount: navItems.length,
                ),
              );
            },
          ),

          // Navigation Items
          SafeArea(
            top: false,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: List.generate(navItems.length, (index) {
                final isActive = activeIndex == index;
                final item = navItems[index];

                return Expanded(
                  child: GestureDetector(
                    onTap: () => context.go(item['href'] as String),
                    behavior: HitTestBehavior.opaque,
                    child: Container(
                      height: 80,
                      child: Stack(
                        alignment: Alignment.center,
                        children: [
                          // Active State (Elevated Floating Circle)
                          AnimatedScale(
                            scale: isActive ? 1.0 : 0.0,
                            duration: const Duration(milliseconds: 300),
                            child: AnimatedContainer(
                              duration: const Duration(milliseconds: 300),
                              margin: const EdgeInsets.only(bottom: 25),
                              width: 48,
                              height: 48,
                              decoration: BoxDecoration(
                                color: const Color(0xFFD4AF37),
                                shape: BoxShape.circle,
                                boxShadow: [
                                  BoxShadow(
                                    color: const Color(
                                      0xFFD4AF37,
                                    ).withOpacity(0.3),
                                    blurRadius: 15,
                                    offset: const Offset(0, 5),
                                  ),
                                ],
                              ),
                              child: Icon(
                                item['icon'] as IconData,
                                color: Colors.black,
                                size: 24,
                              ),
                            ),
                          ),

                          // Inactive State (Icon + Label)
                          if (!isActive)
                            Column(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                Icon(
                                  item['icon'] as IconData,
                                  color: Colors.white.withOpacity(0.6),
                                  size: 24,
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  item['label'] as String,
                                  style: TextStyle(
                                    color: Colors.white.withOpacity(0.6),
                                    fontSize: 10,
                                  ),
                                ),
                              ],
                            ),
                        ],
                      ),
                    ),
                  ),
                );
              }),
            ),
          ),
        ],
      ),
    );
  }
}

class DynamicNotchPainter extends CustomPainter {
  final double activeIndex;
  final int itemCount;

  DynamicNotchPainter({required this.activeIndex, required this.itemCount});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..shader = const LinearGradient(
        begin: Alignment.topCenter,
        end: Alignment.bottomCenter,
        colors: [Color(0xFF000000), Color(0xFF000000)],
      ).createShader(Rect.fromLTWH(0, 0, size.width, size.height));

    final path = Path();

    // Logic from Next.js: notchCenter = (activeIndex + 0.5) * (100 / itemCount)
    final double viewWidth = size.width;
    final double notchCenter = (activeIndex + 0.5) * (viewWidth / itemCount);

    // Constants from Next.js code
    const double notchWidth = 45; // Reduced from 140 for tighter curve
    const double notchDepth = 35; // Reduced from 40 for less dramatic cutout

    path.moveTo(0, 0);
    path.lineTo(notchCenter - notchWidth, 0);

    // First Cubic Curve (C notchCenter - notchWidth * 0.55, 0 ...)
    path.cubicTo(
      notchCenter - notchWidth * 0.55,
      0,
      notchCenter - notchWidth * 0.55,
      notchDepth,
      notchCenter,
      notchDepth,
    );

    // Second Cubic Curve
    path.cubicTo(
      notchCenter + notchWidth * 0.55,
      notchDepth,
      notchCenter + notchWidth * 0.55,
      0,
      notchCenter + notchWidth,
      0,
    );

    path.lineTo(size.width, 0);
    path.lineTo(size.width, size.height);
    path.lineTo(0, size.height);
    path.close();

    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant DynamicNotchPainter oldDelegate) =>
      oldDelegate.activeIndex != activeIndex;
}
