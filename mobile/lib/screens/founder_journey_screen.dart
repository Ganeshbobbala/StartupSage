import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../core/constants/app_colors.dart';
import '../providers/game_provider.dart';
import '../features/auth/screens/login_screen.dart';
import '../widgets/mentor_card.dart';
import '../widgets/mission_card.dart';
import '../widgets/journey_timeline.dart';
import 'mission_stage_screen.dart';

class FounderJourneyScreen extends StatefulWidget {
  const FounderJourneyScreen({super.key});

  @override
  State<FounderJourneyScreen> createState() => _FounderJourneyScreenState();
}

class _FounderJourneyScreenState extends State<FounderJourneyScreen> {
  int? _localCurrentStage;

  final List<Map<String, String>> missions = const [
    {
      'title': 'Find a Problem',
      'room': 'Spark Discovery Lab',
      'desc': 'Interview virtual customers and select your problem domain.'
    },
    {
      'title': 'Validate Your Idea',
      'room': 'Customer Validation Room',
      'desc': 'Test your idea with 3-way virtual customer conversations.'
    },
    {
      'title': 'Create Your Plan',
      'room': 'Canvas Strategy Room',
      'desc': 'Build your 6-block Lean Canvas strategy.'
    },
    {
      'title': 'Build Your MVP',
      'room': 'MVP Launch Studio',
      'desc': 'Allocate seed budget to build product features.'
    },
    {
      'title': 'Launch & Crisis',
      'room': 'Crisis Arena',
      'desc': 'Face "The Wall" and solve customer complaints.'
    },
    {
      'title': 'Grow Startup',
      'room': 'Growth Engine Room',
      'desc': 'Run 6 months of growth experiments.'
    },
    {
      'title': 'Scale or Pivot',
      'room': 'Founder Crossroads',
      'desc': 'Make the final strategic crossroads decision.'
    },
    {
      'title': 'Become a Founder',
      'room': 'Graduation Hall',
      'desc': 'Receive your Founder Passport and certificate.'
    },
  ];

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<GameProvider>(context);
    final isDark = provider.themeMode == ThemeMode.dark;
    
    final completedStages = provider.completedStages;
    final activeStage = provider.currentStage;
    
    // Default to the actual stage they are on, or clamp if they finished all
    final currentStage = _localCurrentStage ?? (activeStage < missions.length ? activeStage : missions.length - 1);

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
          'Founder Journey Map 🗺️',
          style: GoogleFonts.plusJakartaSans(
            color: isDark ? Colors.white : const Color(0xFF1E293B),
            fontWeight: FontWeight.w900,
            fontSize: 16,
          ),
        ),
        actions: [
          Container(
            margin: const EdgeInsets.only(right: 16, top: 12, bottom: 12),
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(
              color: AppColors.primary,
              borderRadius: BorderRadius.circular(12),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.bolt, color: Colors.white, size: 16),
                const SizedBox(width: 4),
                Text(
                  '${provider.xp} XP',
                  style: GoogleFonts.inter(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 12),
                ),
              ],
            ),
          )
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Virtual Mentor Sage
            MentorCard(
              mentorName: 'Sage',
              role: 'Virtual Mentor',
              message:
                  'Welcome to Startup Academy! You are currently inside the ${missions[currentStage]['room']}. Tap Enter Mission below to begin stage ${currentStage + 1}!',
              actionText: 'Enter Stage ${currentStage + 1}',
              onAction: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(
                    builder: (context) => MissionStageScreen(stageNumber: currentStage + 1),
                  ),
                );
              },
            ),
            const SizedBox(height: 16),

            Text(
              'Startup Academy Map',
              style: GoogleFonts.plusJakartaSans(
                fontSize: 14,
                fontWeight: FontWeight.w900,
                color: AppColors.primary,
              ),
            ),
            JourneyTimeline(
              completedStages: completedStages,
              currentStage: currentStage,
              isDark: isDark,
              onSelectStage: (idx) {
                setState(() {
                  _localCurrentStage = idx;
                });
              },
            ),
            const SizedBox(height: 12),

            Text(
              'Academy Missions',
              style: GoogleFonts.plusJakartaSans(
                fontSize: 16,
                fontWeight: FontWeight.bold,
                color: isDark ? Colors.white : const Color(0xFF1E293B),
              ),
            ),
            const SizedBox(height: 8),

            ...List.generate(missions.length, (idx) {
              final m = missions[idx];
              return MissionCard(
                stageIndex: idx,
                title: m['title']!,
                roomName: m['room']!,
                description: m['desc']!,
                isCompleted: completedStages.contains(idx),
                isCurrent: currentStage == idx,
                isDark: isDark,
                onEnterMission: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (context) => MissionStageScreen(stageNumber: idx + 1),
                    ),
                  );
                },
              );
            }),
          ],
        ),
      ),
    );
  }
}
