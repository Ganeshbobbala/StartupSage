import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../core/constants/app_colors.dart';
import '../providers/game_provider.dart';
import '../widgets/mentor_card.dart';
import '../widgets/customer_card.dart';

class MissionStageScreen extends StatefulWidget {
  final int stageNumber;
  const MissionStageScreen({super.key, this.stageNumber = 1});

  @override
  State<MissionStageScreen> createState() => _MissionStageScreenState();
}

class _MissionStageScreenState extends State<MissionStageScreen> {
  String? selectedCustomer;
  bool decisionMade = false;

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<GameProvider>(context);
    final isDark = provider.themeMode == ThemeMode.dark;

    return Scaffold(
      backgroundColor: isDark ? AppColors.bgDark : const Color(0xFFFAF9F6),
      appBar: AppBar(
        backgroundColor: isDark ? AppColors.bgDark : Colors.white,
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
              onPressed: () => Navigator.pop(context),
            ),
          ),
        ),
        title: Text(
          'Mission ${widget.stageNumber}: Stage Simulation',
          style: GoogleFonts.plusJakartaSans(
            color: isDark ? Colors.white : const Color(0xFF1E293B),
            fontWeight: FontWeight.w900,
            fontSize: 16,
          ),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            MentorCard(
              mentorName: 'Sage',
              role: 'Virtual Mentor',
              message:
                  'Welcome to Stage ${widget.stageNumber} simulation! Listen to virtual customers explain their real-world problems. Select a customer to interview and formulate your startup solution!',
            ),
            const SizedBox(height: 16),
            Text(
              'Virtual Customers',
              style: GoogleFonts.plusJakartaSans(
                fontSize: 15,
                fontWeight: FontWeight.bold,
                color: isDark ? Colors.white : const Color(0xFF1E293B),
              ),
            ),
            const SizedBox(height: 10),
            CustomerCard(
              name: 'Mrs. Sharma',
              role: 'Teacher',
              avatar: '👩‍🏫',
              problemStatement: 'I spend 3 hours every evening manually grading paper worksheets instead of planning engaging lessons.',
              isSelected: selectedCustomer == 'Mrs. Sharma',
              onSelect: () => setState(() => selectedCustomer = 'Mrs. Sharma'),
            ),
            const SizedBox(height: 10),
            CustomerCard(
              name: 'Dr. Mehta',
              role: 'Doctor',
              avatar: '👨‍⚕️',
              problemStatement: 'Patients forget follow-up appointments and misplace paper prescription records.',
              isSelected: selectedCustomer == 'Dr. Mehta',
              onSelect: () => setState(() => selectedCustomer = 'Dr. Mehta'),
            ),
            const SizedBox(height: 10),
            CustomerCard(
              name: 'Ramesh K.',
              role: 'Farmer',
              avatar: '🌾',
              problemStatement: 'Unpredictable rainfall causes soil damage because we lack simple local moisture sensors.',
              isSelected: selectedCustomer == 'Ramesh K.',
              onSelect: () => setState(() => selectedCustomer = 'Ramesh K.'),
            ),
            const SizedBox(height: 20),
            SizedBox(
              width: double.infinity,
              height: 48,
              child: ElevatedButton(
                onPressed: selectedCustomer != null && !decisionMade
                    ? () {
                        setState(() {
                          decisionMade = true;
                        });
                        // Award XP and coins through GameProvider
                        final gameProvider = Provider.of<GameProvider>(context, listen: false);
                        gameProvider.completeStage(widget.stageNumber - 1);
                      }
                    : null,
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.primary,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                  disabledBackgroundColor: isDark ? const Color(0xFF1E2640) : const Color(0xFFE2E8F0),
                ),
                child: Text(
                  decisionMade ? 'Solution Formulated' : 'Formulate Solution',
                  style: GoogleFonts.inter(fontWeight: FontWeight.bold, color: Colors.white),
                ),
              ),
            ),
            if (decisionMade) ...[
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: isDark ? const Color(0xFF064E3B).withOpacity(0.3) : const Color(0xFFECFDF5),
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: isDark ? const Color(0xFF059669) : const Color(0xFFA7F3D0)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Mission Accomplished! 🎉',
                      style: GoogleFonts.plusJakartaSans(
                        fontWeight: FontWeight.bold,
                        color: isDark ? const Color(0xFF34D399) : const Color(0xFF047857),
                        fontSize: 14,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'You successfully validated customer demand. +150 XP awarded!',
                      style: GoogleFonts.inter(
                        color: isDark ? Colors.white70 : const Color(0xFF065F46),
                        fontSize: 12,
                      ),
                    )
                  ],
                ),
              ),
            ]
          ],
        ),
      ),
    );
  }
}
