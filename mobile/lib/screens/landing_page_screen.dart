import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../core/constants/app_colors.dart';
import '../core/theme/app_theme.dart';
import '../providers/game_provider.dart';
import '../features/auth/screens/login_screen.dart';

class LandingPageScreen extends StatefulWidget {
  const LandingPageScreen({super.key});

  @override
  State<LandingPageScreen> createState() => _LandingPageScreenState();
}

class _LandingPageScreenState extends State<LandingPageScreen> {
  int _selectedDomainIndex = 0;

  final List<Map<String, dynamic>> domains = const [
    {
      'name': 'EdTech',
      'icon': '📚',
      'title': 'Interactive Gamified Learning App',
      'problem': 'Students get bored reading heavy textbooks without interactive quizzes and real-time rewards.',
      'reaction': 'I wish learning math felt as fun as playing my favorite mobile game!',
      'feedback': 'Focus on micro-lessons, daily XP streaks, and avatar customization to boost engagement.'
    },
    {
      'name': 'AgriTech',
      'icon': '🌱',
      'title': 'IoT Soil Moisture Sensor',
      'problem': 'Unpredictable weather and dry seasons damage crops due to lack of local soil telemetry.',
      'reaction': 'I want a simple device that tells me exactly when to water my crops.',
      'feedback': 'Use low-power hardware, build a simple mobile alert, and focus on crop-specific profiles.'
    },
    {
      'name': 'HealthTech',
      'icon': '🏥',
      'title': 'Virtual Patient Care Diary',
      'problem': 'Post-op patients struggle to track medication schedule and share recovery progress with doctors.',
      'reaction': 'Managing five different pills a day is confusing; I need automatic daily reminders.',
      'feedback': 'Ensure HIPAA compliance, design a highly readable senior-friendly UI, and add family alerts.'
    },
    {
      'name': 'FinTech',
      'icon': '💳',
      'title': 'Teen Expense Tracker',
      'problem': 'Young students spend allowance unchecked and miss out on learning basic personal finance.',
      'reaction': 'I want a custom card where I can save up coins for my dream gaming console.',
      'feedback': 'Integrate parent controls, gamify savings goals, and add bite-sized financial lessons.'
    },
    {
      'name': 'AI & SaaS',
      'icon': '🤖',
      'title': 'Automated Classroom Assistant',
      'problem': 'Teachers spend hours drafting worksheets and lesson plans from scratch every week.',
      'reaction': 'Creating fresh homework problems every Sunday night takes forever.',
      'feedback': 'Provide pre-made templates, focus on prompt simplicity, and allow exporting to PDFs.'
    },
  ];

  final List<Map<String, String>> missions = const [
    {'num': 'MISSION 0', 'title': 'Spark Discovery', 'desc': 'Identify real community challenges and select your startup domain.'},
    {'num': 'num 1', 'title': 'Customer Validation', 'desc': 'Interview virtual users and measure problem urgency score.'},
    {'num': 'num 2', 'title': 'Canvas Strategy', 'desc': 'Map out value proposition, revenue model, and key metrics.'},
    {'num': 'num 3', 'title': 'Co-Founder HQ', 'desc': 'Recruit tech, design, and marketing co-founders.'},
    {'num': 'num 4', 'title': 'MVP Studio', 'desc': 'Allocate seed budget and build your minimum viable product.'},
    {'num': 'num 5', 'title': 'Crisis Arena', 'desc': 'Navigate emergency customer feedback and pivot under pressure.'},
    {'num': 'num 6', 'title': 'Growth Engine', 'desc': 'Run 6 months of user acquisition & marketing experiments.'},
    {'num': 'num 7', 'title': 'Founder Passport', 'desc': 'Present to virtual investors and claim your graduation pass.'},
  ];

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<GameProvider>(context);
    final isDark = provider.themeMode == ThemeMode.dark;
    final currentDomain = domains[_selectedDomainIndex];

    return Scaffold(
      backgroundColor: isDark ? AppColors.bgDark : AppColors.bgLight,
      body: Stack(
        children: [
          SafeArea(
            child: SingleChildScrollView(
              padding: const EdgeInsets.symmetric(horizontal: 20.0, vertical: 10.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  const SizedBox(height: 50), // Spacing for floating header

                  // Logo and Hero Title
                  Center(
                    child: Column(
                      children: [
                        RichText(
                          text: TextSpan(
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 34,
                              fontWeight: FontWeight.w900,
                              color: isDark ? Colors.white : AppColors.textDark,
                              letterSpacing: -1.0,
                            ),
                            children: const [
                              TextSpan(text: 'Startup'),
                              TextSpan(
                                text: 'Sage',
                                style: TextStyle(color: AppColors.primary),
                              ),
                            ],
                          ),
                        ),
                        Text(
                          'VIRTUAL INCUBATOR',
                          style: GoogleFonts.inter(
                            fontSize: 10,
                            fontWeight: FontWeight.bold,
                            color: AppColors.primary,
                            letterSpacing: 3.0,
                          ),
                        ),
                      ],
                    ),
                  ),

                  const SizedBox(height: 36),

                  // Pill Badge
                  Center(
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                      decoration: BoxDecoration(
                        color: AppColors.primary.withValues(alpha: 0.12),
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(color: AppColors.primary.withValues(alpha: 0.25)),
                      ),
                      child: Text(
                        '✨ Virtual for Students • Classes 6 to 12',
                        style: GoogleFonts.inter(
                          color: AppColors.primary,
                          fontWeight: FontWeight.bold,
                          fontSize: 11,
                        ),
                      ),
                    ),
                  ),

                  const SizedBox(height: 18),

                  // Main Headline
                  Text(
                    'Turn Your Ideas Into\nReal-World Startups',
                    textAlign: TextAlign.center,
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 30,
                      fontWeight: FontWeight.w900,
                      color: isDark ? Colors.white : AppColors.textDark,
                      height: 1.2,
                    ),
                  ),

                  const SizedBox(height: 14),

                  // Sub-headline description
                  Text(
                    'Step into an interactive virtual startup simulation. Validate real-world problems, build co-founder teams, allocate seed budgets, test decisions with virtual customers, and earn your digital Founder Passport!',
                    textAlign: TextAlign.center,
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      color: AppColors.textMuted,
                      height: 1.5,
                    ),
                  ),

                  const SizedBox(height: 28),

                  // Start Journey CTA Button
                  ElevatedButton(
                    onPressed: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(builder: (context) => const LoginScreen()),
                      );
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.primary,
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16),
                      ),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(
                          'Start Founder Journey',
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 15,
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                        const SizedBox(width: 8),
                        const Icon(Icons.arrow_forward_rounded, color: Colors.white, size: 18),
                      ],
                    ),
                  ),

                  const SizedBox(height: 48),

                  // Section 2: Explore Domains Showcase
                  Text(
                    'LIVE VIRTUAL SHOWCASE',
                    style: GoogleFonts.inter(
                      fontSize: 10,
                      fontWeight: FontWeight.w900,
                      color: AppColors.primary,
                      letterSpacing: 1.5,
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'Explore Real Student Startup Domains',
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 20,
                      fontWeight: FontWeight.bold,
                      color: isDark ? Colors.white : AppColors.textDark,
                    ),
                  ),
                  const SizedBox(height: 16),

                  // Domain horizontal tab bar
                  SizedBox(
                    height: 44,
                    child: ListView.builder(
                      scrollDirection: Axis.horizontal,
                      itemCount: domains.length,
                      itemBuilder: (context, idx) {
                        final d = domains[idx];
                        final isSel = _selectedDomainIndex == idx;
                        return GestureDetector(
                          onTap: () => setState(() => _selectedDomainIndex = idx),
                          child: AnimatedContainer(
                            duration: const Duration(milliseconds: 200),
                            margin: const EdgeInsets.only(right: 8),
                            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                            decoration: BoxDecoration(
                              color: isSel ? AppColors.primary : (isDark ? const Color(0xFF13192B) : const Color(0xFFF1F5F9)),
                              borderRadius: BorderRadius.circular(14),
                              border: Border.all(
                                color: isSel ? AppColors.primary : (isDark ? const Color(0xFF2D3754) : const Color(0xFFCBD5E1)),
                              ),
                            ),
                            child: Row(
                              children: [
                                Text(d['icon']!, style: const TextStyle(fontSize: 14)),
                                const SizedBox(width: 6),
                                Text(
                                  d['name']!,
                                  style: GoogleFonts.inter(
                                    fontWeight: FontWeight.bold,
                                    fontSize: 12,
                                    color: isSel ? Colors.white : (isDark ? Colors.white70 : AppColors.textDark),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        );
                      },
                    ),
                  ),

                  const SizedBox(height: 14),

                  // Domain details card
                  Container(
                    padding: const EdgeInsets.all(20),
                    decoration: AppTheme.cardDecoration(isDark: isDark),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                              decoration: BoxDecoration(
                                color: AppColors.primary.withValues(alpha: 0.15),
                                borderRadius: BorderRadius.circular(8),
                              ),
                              child: Text(
                                '${currentDomain['name']} Innovation Track',
                                style: GoogleFonts.inter(color: AppColors.primary, fontWeight: FontWeight.bold, fontSize: 10),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 12),
                        Text(
                          currentDomain['title']!,
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                            color: isDark ? Colors.white : AppColors.textDark,
                          ),
                        ),
                        const SizedBox(height: 8),
                        RichText(
                          text: TextSpan(
                            style: GoogleFonts.inter(fontSize: 12, height: 1.5),
                            children: [
                              TextSpan(
                                text: 'Problem: ',
                                style: TextStyle(color: Colors.orange, fontWeight: FontWeight.bold),
                              ),
                              TextSpan(
                                text: currentDomain['problem']!,
                                style: TextStyle(color: isDark ? Colors.white70 : AppColors.textDark),
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(height: 16),
                        Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: isDark ? const Color(0xFF1C253B) : const Color(0xFFF1F5F9),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Text('💬', style: TextStyle(fontSize: 16)),
                              const SizedBox(width: 8),
                              Expanded(
                                child: Text(
                                  'CUSTOMER REACTION:\n"${currentDomain['reaction']}"',
                                  style: GoogleFonts.inter(
                                    fontSize: 11,
                                    fontWeight: FontWeight.bold,
                                    color: isDark ? const Color(0xFF38BDF8) : const Color(0xFF0369A1),
                                    height: 1.4,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(height: 10),
                        Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: isDark ? const Color(0xFF2B201A) : const Color(0xFFFEF3C7),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Text('🧠', style: TextStyle(fontSize: 16)),
                              const SizedBox(width: 8),
                              Expanded(
                                child: Text(
                                  'MENTOR SAGE FEEDBACK:\n"${currentDomain['feedback']}"',
                                  style: GoogleFonts.inter(
                                    fontSize: 11,
                                    fontWeight: FontWeight.bold,
                                    color: AppColors.primary,
                                    height: 1.4,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),

                  const SizedBox(height: 48),

                  // Section 3: The 8 Incubator Missions
                  Text(
                    'STRUCTURED LEARNING PATH',
                    style: GoogleFonts.inter(
                      fontSize: 10,
                      fontWeight: FontWeight.w900,
                      color: AppColors.primary,
                      letterSpacing: 1.5,
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'The 8 Incubator Missions',
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 22,
                      fontWeight: FontWeight.bold,
                      color: isDark ? Colors.white : AppColors.textDark,
                    ),
                  ),
                  const SizedBox(height: 16),

                  // List of missions
                  ListView.builder(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    itemCount: missions.length,
                    itemBuilder: (context, idx) {
                      final m = missions[idx];
                      return Container(
                        margin: const EdgeInsets.only(bottom: 12),
                        padding: const EdgeInsets.all(16),
                        decoration: AppTheme.cardDecoration(isDark: isDark),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Container(
                              width: 32,
                              height: 32,
                              decoration: BoxDecoration(
                                color: AppColors.primary.withValues(alpha: 0.15),
                                shape: BoxShape.circle,
                              ),
                              child: Center(
                                child: Text(
                                  '$idx',
                                  style: GoogleFonts.plusJakartaSans(
                                    fontWeight: FontWeight.bold,
                                    color: AppColors.primary,
                                    fontSize: 13,
                                  ),
                                ),
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    m['title']!,
                                    style: GoogleFonts.plusJakartaSans(
                                      fontSize: 14,
                                      fontWeight: FontWeight.bold,
                                      color: isDark ? Colors.white : AppColors.textDark,
                                    ),
                                  ),
                                  const SizedBox(height: 4),
                                  Text(
                                    m['desc']!,
                                    style: GoogleFonts.inter(
                                      fontSize: 12,
                                      color: AppColors.textMuted,
                                      height: 1.4,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      );
                    },
                  ),

                  const SizedBox(height: 48),

                  // Section 4: Call to Action Banner
                  Container(
                    padding: const EdgeInsets.all(28),
                    decoration: BoxDecoration(
                      gradient: const LinearGradient(
                        colors: [Color(0xFF6366F1), AppColors.primary],
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                      ),
                      borderRadius: BorderRadius.circular(24),
                    ),
                    child: Column(
                      children: [
                        Text(
                          'Ready to Launch Your Founder Journey?',
                          textAlign: TextAlign.center,
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 22,
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          'Join thousands of school founders exploring innovation, team building, and creative problem solving.',
                          textAlign: TextAlign.center,
                          style: GoogleFonts.inter(
                            fontSize: 13,
                            color: Colors.white.withOpacity(0.9),
                            height: 1.4,
                          ),
                        ),
                        const SizedBox(height: 20),
                        ElevatedButton(
                          onPressed: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(builder: (context) => const LoginScreen()),
                            );
                          },
                          style: ElevatedButton.styleFrom(
                            backgroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                          ),
                          child: Text(
                            'Start Adventure Now 🚀',
                            style: GoogleFonts.plusJakartaSans(
                              color: AppColors.primary,
                              fontWeight: FontWeight.bold,
                              fontSize: 14,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),

                  const SizedBox(height: 48),
                ],
              ),
            ),
          ),

          // Floating theme toggle icon button in the top right
          Positioned(
            top: MediaQuery.of(context).padding.top + 10,
            right: 16,
            child: Container(
              decoration: BoxDecoration(
                color: isDark ? const Color(0xFF13192B) : const Color(0xFFF1F5F9),
                shape: BoxShape.circle,
                border: Border.all(
                  color: isDark ? const Color(0xFF2D3754) : const Color(0xFFCBD5E1),
                  width: 1.5,
                ),
              ),
              child: IconButton(
                icon: Icon(
                  isDark ? Icons.light_mode_rounded : Icons.dark_mode_rounded,
                  color: isDark ? Colors.amber : const Color(0xFF1E293B),
                  size: 22,
                ),
                onPressed: () {
                  provider.selectTheme(isDark ? ThemeMode.light : ThemeMode.dark);
                },
              ),
            ),
          ),
        ],
      ),
    );
  }
}
