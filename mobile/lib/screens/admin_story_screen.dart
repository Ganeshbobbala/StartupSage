import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../core/constants/app_colors.dart';
import '../core/theme/app_theme.dart';
import '../providers/game_provider.dart';
import '../features/auth/screens/login_screen.dart';

class AdminStoryScreen extends StatelessWidget {
  const AdminStoryScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<GameProvider>(context);
    final isDark = provider.themeMode == ThemeMode.dark;

    return Scaffold(
      backgroundColor: isDark ? AppColors.bgDark : AppColors.bgLight,
      appBar: AppBar(
        backgroundColor: const Color(0xFF1E2640),
        elevation: 0,
        leading: Padding(
          padding: const EdgeInsets.all(8.0),
          child: Container(
            decoration: const BoxDecoration(
              color: Color(0xFF64748B),
              shape: BoxShape.circle,
            ),
            child: IconButton(
              icon: const Icon(Icons.arrow_back_rounded, color: Colors.white, size: 16),
              padding: EdgeInsets.zero,
              constraints: const BoxConstraints(),
              onPressed: () {
                provider.logout();
                Navigator.pushReplacement(
                  context,
                  MaterialPageRoute(builder: (context) => const LoginScreen()),
                );
              },
            ),
          ),
        ),
        title: Text(
          'Academy Director Portal 🏛️',
          style: GoogleFonts.plusJakartaSans(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 16),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Director welcome card
            Container(
              padding: const EdgeInsets.all(18),
              decoration: AppTheme.cardDecoration(isDark: isDark),
              child: Row(
                children: [
                  const Text('🏛️', style: TextStyle(fontSize: 36)),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Startup Academy Director',
                          style: GoogleFonts.plusJakartaSans(
                            color: isDark ? Colors.white : AppColors.textDark,
                            fontWeight: FontWeight.bold,
                            fontSize: 16,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          '1,420 Active Student Founders | 540 Passports Issued',
                          style: GoogleFonts.inter(
                            color: AppColors.textMuted,
                            fontSize: 12,
                            fontWeight: FontWeight.w500,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),
            
            Text(
              'Mission Completion Funnel',
              style: GoogleFonts.plusJakartaSans(
                fontSize: 15,
                fontWeight: FontWeight.bold,
                color: isDark ? Colors.white : AppColors.textDark,
              ),
            ),
            const SizedBox(height: 10),
            
            _funnelItem('Mission 1: Find Problem', 1.0, '1,420 Founders', isDark),
            _funnelItem('Mission 2: Validate Idea', 0.9, '1,280 Founders', isDark),
            _funnelItem('Mission 3: Create Plan', 0.78, '1,110 Founders', isDark),
            _funnelItem('Mission 4: Build MVP', 0.66, '940 Founders', isDark),
            _funnelItem('Mission 5: Launch & Wall', 0.58, '820 Founders', isDark),
            _funnelItem('Mission 6: Grow Startup', 0.5, '710 Founders', isDark),
            _funnelItem('Mission 7: Scale Crossroads', 0.44, '620 Founders', isDark),
            _funnelItem('Mission 8: Founder Passport', 0.38, '540 Passports', isDark),
          ],
        ),
      ),
    );
  }

  Widget _funnelItem(String label, double progress, String count, bool isDark) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(16),
      decoration: AppTheme.cardDecoration(isDark: isDark),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                label,
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 12,
                  fontWeight: FontWeight.bold,
                  color: isDark ? Colors.white : AppColors.textDark,
                ),
              ),
              Text(
                count,
                style: GoogleFonts.inter(
                  fontSize: 11,
                  fontWeight: FontWeight.bold,
                  color: AppColors.primary,
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          LinearProgressIndicator(
            value: progress,
            backgroundColor: isDark ? const Color(0xFF1E2640) : const Color(0xFFF1F5F9),
            color: AppColors.primary,
            minHeight: 6,
            borderRadius: BorderRadius.circular(3),
          ),
        ],
      ),
    );
  }
}
