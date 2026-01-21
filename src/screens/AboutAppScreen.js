import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

const { width } = Dimensions.get('window');

const AboutAppScreen = ({ navigation }) => {
  const InfoCard = ({ icon, title, children, gradientColors = theme.gradients.glass }) => (
    <LinearGradient
      colors={gradientColors}
      style={styles.infoCard}
    >
      <View style={styles.cardHeader}>
        <Ionicons name={icon} size={28} color={theme.colors.primary} />
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      <View style={styles.cardContent}>
        {children}
      </View>
    </LinearGradient>
  );

  const FeatureItem = ({ icon, title, description }) => (
    <View style={styles.featureItem}>
      <View style={styles.featureIcon}>
        <Ionicons name={icon} size={20} color={theme.colors.primary} />
      </View>
      <View style={styles.featureText}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </View>
  );

  const Step = ({ number, title, description, icon }) => (
    <View style={styles.stepItem}>
      <LinearGradient
        colors={theme.gradients.primary}
        style={styles.stepNumber}
      >
        <Text style={styles.stepNumberText}>{number}</Text>
      </LinearGradient>
      <View style={styles.stepContent}>
        <View style={styles.stepHeader}>
          <Ionicons name={icon} size={20} color={theme.colors.primary} />
          <Text style={styles.stepTitle}>{title}</Text>
        </View>
        <Text style={styles.stepDescription}>{description}</Text>
      </View>
    </View>
  );

  return (
    <LinearGradient
      colors={theme.gradients.background}
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>About CivicIssues</Text>
            <Text style={styles.headerSubtitle}>Empowering communities through technology</Text>
          </View>
        </View>

        {/* App Introduction */}
        <LinearGradient
          colors={theme.gradients.modernHeader}
          style={styles.heroSection}
        >
          <View style={styles.heroContent}>
            <Ionicons name="megaphone" size={48} color="white" />
            <Text style={styles.heroTitle}>Your Voice, Your Community</Text>
            <Text style={styles.heroSubtitle}>
              CivicIssues bridges the gap between citizens and local authorities, 
              making it easier than ever to report issues and create positive change.
            </Text>
          </View>
        </LinearGradient>

        {/* How the App Works */}
        <InfoCard 
          icon="settings-outline" 
          title="How CivicIssues Works"
          gradientColors={['rgba(99, 102, 241, 0.1)', 'rgba(99, 102, 241, 0.05)']}
        >
          <Step 
            number="1"
            icon="camera"
            title="Report & Submit"
            description="Take a photo of the civic issue and submit your complaint with location details. Your report is categorized and routed to the appropriate department."
          />
          <Step 
            number="2"
            icon="people"
            title="Community Verification"
            description="Your complaint enters verification phase. Neighbors can upvote to prioritize the issue. If no upvotes in 2 days, a ground worker is sent for verification."
          />
          <Step 
            number="3"
            icon="checkmark-circle"
            title="Verified & In Progress"
            description="Once verified, you get a 'Complaint Verified - We will get there' notification. When work begins, you receive 'Under Process' updates."
          />
          <Step 
            number="4"
            icon="trophy"
            title="Resolution & Rewards"
            description="Upon completion, you receive 'Issue Resolved' notification with thanks. You're awarded badges for your civic contribution!"
          />
        </InfoCard>

        {/* How We Take Actions */}
        <InfoCard 
          icon="flash-outline" 
          title="Our Action Process"
          gradientColors={['rgba(16, 185, 129, 0.1)', 'rgba(16, 185, 129, 0.05)']}
        >
          <FeatureItem
            icon="git-branch"
            title="Smart Department Routing"
            description="Your complaint is automatically routed to the correct government department based on the category you select."
          />
          <FeatureItem
            icon="people"
            title="Community-Driven Verification"
            description="Neighbors can upvote complaints to fast-track verification. No community support? Ground workers verify within 48 hours."
          />
          <FeatureItem
            icon="map"
            title="Admin Map Integration"
            description="Our admin dashboard features interactive maps showing complaint density and patterns across localities for better resource allocation."
          />
          <FeatureItem
            icon="notifications"
            title="Multi-Stage Notifications"
            description="Stay informed with 'Under Verification' → 'Verified' → 'Under Process' → 'Issue Resolved' status updates."
          />
          <FeatureItem
            icon="trophy"
            title="Gamified Civic Engagement"
            description="Earn badges and recognition for successful complaint resolutions, encouraging continued community participation."
          />
        </InfoCard>

        {/* Key Features */}
        <InfoCard 
          icon="star-outline" 
          title="Key Features"
          gradientColors={['rgba(245, 158, 11, 0.1)', 'rgba(245, 158, 11, 0.05)']}
        >
          <FeatureItem
            icon="location"
            title="GPS Integration"
            description="Precise location tracking ensures authorities know exactly where the issue is located."
          />
          <FeatureItem
            icon="camera"
            title="Photo Evidence"
            description="Visual documentation with timestamps helps authorities understand and prioritize issues."
          />
          <FeatureItem
            icon="stats-chart"
            title="Impact Dashboard"
            description="Track your community contribution and see the collective impact of all citizens."
          />
          <FeatureItem
            icon="refresh"
            title="Real-time Status"
            description="Live updates on your complaints from submission to resolution."
          />
        </InfoCard>

        {/* Future Plans */}
        <InfoCard 
          icon="rocket-outline" 
          title="Future Roadmap"
          gradientColors={['rgba(139, 92, 246, 0.1)', 'rgba(139, 92, 246, 0.05)']}
        >
          <FeatureItem
            icon="camera"
            title="AI Photo Verification"
            description="Machine Learning model to automatically verify photo authenticity and detect duplicate or false reports."
          />
          <FeatureItem
            icon="map"
            title="Enhanced Community Maps"
            description="Public-facing interactive maps showing resolved issues and community impact statistics."
          />
          <FeatureItem
            icon="chatbubbles"
            title="Neighbor Connect Forums"
            description="Connect with neighbors, discuss local issues, and organize community improvement initiatives."
          />
          <FeatureItem
            icon="trophy"
            title="Advanced Gamification"
            description="Expanded badge system, leaderboards, and community challenges to boost civic participation."
          />
          <FeatureItem
            icon="language"
            title="Multi-language Support"
            description="Making civic engagement accessible to diverse communities with multiple language options."
          />
          <FeatureItem
            icon="call"
            title="Emergency Integration"
            description="Direct integration with emergency services for urgent safety issues requiring immediate response."
          />
        </InfoCard>

        {/* Legal Compliance */}
        <InfoCard 
          icon="shield-checkmark-outline" 
          title="Legal Compliance & Data Integrity"
          gradientColors={['rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.05)']}
        >
          <FeatureItem
            icon="warning"
            title="False Report Prevention"
            description="Our system tracks and monitors all submissions to maintain data integrity and prevent misuse."
          />
          <FeatureItem
            icon="document-text"
            title="Legal Accountability"
            description="Users found uploading false or misleading information will be held accountable under relevant laws for wasting government resources."
          />
          <FeatureItem
            icon="shield"
            title="Responsible Reporting"
            description="We encourage honest, accurate reporting to ensure resources are directed where they're truly needed."
          />
          <FeatureItem
            icon="checkmark-circle"
            title="Verification Standards"
            description="Multiple verification layers including community input and ground verification ensure report authenticity."
          />
        </InfoCard>

        {/* Vision Statement */}
        <LinearGradient
          colors={theme.gradients.glass}
          style={styles.visionCard}
        >
          <View style={styles.visionHeader}>
            <Ionicons name="eye" size={32} color={theme.colors.primary} />
            <Text style={styles.visionTitle}>Our Vision</Text>
          </View>
          <Text style={styles.visionText}>
            To create digitally empowered communities where every citizen's voice is heard, 
            every issue is addressed efficiently, and local governance becomes truly transparent 
            and responsive to the people it serves.
          </Text>
          <Text style={styles.visionQuote}>
            "Transforming communities through technology, one voice at a time. Because every report matters, every citizen counts, and every solution builds a better tomorrow." 
          </Text>
        </LinearGradient>

        {/* Version & Credits */}
        <LinearGradient
          colors={theme.gradients.glass}
          style={styles.creditsCard}
        >
          <View style={styles.creditsHeader}>
            <Ionicons name="information-circle" size={24} color={theme.colors.primary} />
            <Text style={styles.creditsTitle}>App Information</Text>
          </View>
          <View style={styles.creditsContent}>
            <Text style={styles.creditsText}>Version 1.0.0</Text>
            <Text style={styles.creditsText}>Made with ❤️</Text>
            <Text style={styles.creditsText}>© 2025 VisionX</Text>
          </View>
        </LinearGradient>

        {/* Call to Action */}
        <TouchableOpacity
          onPress={() => navigation.navigate('SubmitComplaint')}
          style={styles.ctaButton}
        >
          <LinearGradient
            colors={theme.gradients.primary}
            style={styles.ctaGradient}
          >
            <Ionicons name="add-circle" size={24} color="white" />
            <Text style={styles.ctaText}>Report Your First Issue</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: theme.spacing.xl,
  },

  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  backButton: {
    padding: theme.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: theme.borderRadius.md,
    marginRight: theme.spacing.md,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    ...theme.typography.h2,
    color: 'white',
    fontWeight: '700',
  },
  headerSubtitle: {
    ...theme.typography.body,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: theme.spacing.xs,
  },

  // Hero Section
  heroSection: {
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
    alignItems: 'center',
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    ...theme.typography.h2,
    color: 'white',
    fontWeight: '700',
    textAlign: 'center',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  heroSubtitle: {
    ...theme.typography.body,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
  },

  // Info Card Styles
  infoCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '40',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  cardTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    fontWeight: '600',
  },
  cardContent: {
    gap: theme.spacing.md,
  },

  // Step Styles
  stepItem: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    ...theme.typography.button,
    color: 'white',
    fontWeight: '700',
  },
  stepContent: {
    flex: 1,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  stepTitle: {
    ...theme.typography.subheading,
    color: theme.colors.text,
    fontWeight: '600',
  },
  stepDescription: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    lineHeight: 22,
  },

  // Feature Item Styles
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
    gap: theme.spacing.md,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.surface + '60',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    ...theme.typography.subheading,
    color: theme.colors.text,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  featureDescription: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },

  // Vision Card
  visionCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    borderWidth: 1,
    borderColor: theme.colors.border + '40',
  },
  visionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  visionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    fontWeight: '600',
  },
  visionText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    lineHeight: 24,
    marginBottom: theme.spacing.lg,
  },
  visionQuote: {
    ...theme.typography.body,
    color: theme.colors.primary,
    fontStyle: 'italic',
    textAlign: 'center',
    fontWeight: '500',
  },

  // Credits Card
  creditsCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '40',
  },
  creditsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  creditsTitle: {
    ...theme.typography.subheading,
    color: theme.colors.text,
    fontWeight: '600',
  },
  creditsContent: {
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  creditsText: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },

  // CTA Button
  ctaButton: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.md,
  },
  ctaText: {
    ...theme.typography.button,
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default AboutAppScreen;