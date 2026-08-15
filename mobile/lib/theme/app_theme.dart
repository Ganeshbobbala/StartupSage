import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  // BPT Orange Design System
  static const Color bptOrange = Color(0xFFFF6B00);
  static const Color bptOrangeHover = Color(0xFFE05D00);
  static const Color bptOrangeLight = Color(0xFFFFF4EC);
  static const Color coralFire = Color(0xFFFF6B00);

  static const Color bgLight = Color(0xFFFAF9F6);
  static const Color bgDark = Color(0xFF0F172A);
  static const Color surfaceDark = Color(0xFF1E293B);
  static const Color cardLight = Colors.white;
  static const Color cardDark = Color(0xFF1E293B);
  static const Color textDark = Color(0xFF1E293B);
  static const Color textLight = Color(0xFFF8FAFC);
  static const Color textMuted = Color(0xFF64748B);
  static const Color borderLight = Color(0xFFE2E8F0);

  static const Color primaryViolet = Color(0xFF8B5CF6);
  static const Color electricCyan = Color(0xFF0EA5E9);
  static const Color amberSpark = Color(0xFFF59E0B);
  static const Color successGreen = Color(0xFF10B981);
  static const Color warningAmber = Color(0xFFF59E0B);

  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      scaffoldBackgroundColor: bgLight,
      colorScheme: const ColorScheme.light(
        primary: bptOrange,
        secondary: electricCyan,
        tertiary: warningAmber,
        surface: cardLight,
        error: Color(0xFFEF4444),
      ),
      textTheme: GoogleFonts.plusJakartaSansTextTheme().copyWith(
        displayLarge: GoogleFonts.plusJakartaSans(
          color: textDark,
          fontSize: 30,
          fontWeight: FontWeight.w800,
        ),
        titleLarge: GoogleFonts.plusJakartaSans(
          color: textDark,
          fontSize: 20,
          fontWeight: FontWeight.bold,
        ),
        bodyLarge: GoogleFonts.inter(
          color: textDark,
          fontSize: 16,
        ),
        bodyMedium: GoogleFonts.inter(
          color: textMuted,
          fontSize: 14,
        ),
      ),
    );
  }

  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      scaffoldBackgroundColor: bgDark,
      colorScheme: const ColorScheme.dark(
        primary: bptOrange,
        secondary: electricCyan,
        tertiary: warningAmber,
        surface: cardDark,
        error: Color(0xFFEF4444),
      ),
      textTheme: GoogleFonts.plusJakartaSansTextTheme().copyWith(
        displayLarge: GoogleFonts.plusJakartaSans(
          color: textLight,
          fontSize: 30,
          fontWeight: FontWeight.w800,
        ),
        titleLarge: GoogleFonts.plusJakartaSans(
          color: textLight,
          fontSize: 20,
          fontWeight: FontWeight.bold,
        ),
        bodyLarge: GoogleFonts.inter(
          color: textLight,
          fontSize: 16,
        ),
        bodyMedium: GoogleFonts.inter(
          color: textMuted,
          fontSize: 14,
        ),
      ),
    );
  }

  static BoxDecoration academyCardDecoration({Color? borderAccent, bool isDark = true}) {
    return BoxDecoration(
      color: isDark ? const Color(0xFF13192B) : Colors.white,
      borderRadius: BorderRadius.circular(18),
      border: Border.all(
        color: borderAccent ?? (isDark ? const Color(0xFF2D3754) : borderLight),
        width: 1.5,
      ),
      boxShadow: const [
        BoxShadow(
          color: Color(0x1A000000),
          blurRadius: 12,
          offset: Offset(0, 4),
        )
      ],
    );
  }

  static BoxDecoration cardDecoration({Color? borderAccent, bool isDark = true}) {
    return academyCardDecoration(borderAccent: borderAccent, isDark: isDark);
  }

  static BoxDecoration glassCardDecoration({Color? borderAccent, bool isDark = true}) {
    return academyCardDecoration(borderAccent: borderAccent, isDark: isDark);
  }

  static BoxDecoration bptButtonDecoration() {
    return BoxDecoration(
      color: bptOrange,
      borderRadius: BorderRadius.circular(14),
      boxShadow: const [
        BoxShadow(
          color: Color(0x4DFF6B00),
          blurRadius: 12,
          offset: Offset(0, 4),
        )
      ],
    );
  }

  static BoxDecoration gradientButtonDecoration() {
    return bptButtonDecoration();
  }

  static BoxDecoration amberButtonDecoration() {
    return BoxDecoration(
      color: amberSpark,
      borderRadius: BorderRadius.circular(14),
      boxShadow: const [
        BoxShadow(
          color: Color(0x4DF59E0B),
          blurRadius: 12,
          offset: Offset(0, 4),
        )
      ],
    );
  }
}
