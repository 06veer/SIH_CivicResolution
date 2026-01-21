import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { complaintsAPI } from '../services/api';
import { useAuth } from '../utils/AuthContext';
import { ModernButton, ModernCard } from '../components/ModernComponents';
import InspirationalQuotes from '../components/InspirationalQuotes';
import { theme } from '../theme/theme';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredComplaints, setFilteredComplaints] = useState([]);

  // Load complaints when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadComplaints();
    }, [])
  );

  // Filter complaints based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredComplaints(complaints);
    } else {
      const filtered = complaints.filter(complaint =>
        complaint.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        complaint.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        complaint.user.full_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredComplaints(filtered);
    }
  }, [searchQuery, complaints]);

  const loadComplaints = async () => {
    try {
      setLoading(true);
      const response = await complaintsAPI.getMyComplaints(1);
      
      if (response.data.success) {
        setComplaints(response.data.data.complaints);
      }
    } catch (error) {
      console.error('Load complaints error:', error);
      Alert.alert('Error', 'Failed to load complaints. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadComplaints();
    setRefreshing(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Submitted': return '#2196F3';
      case 'In Progress': return '#FF9800';
      case 'Resolved': return '#4CAF50';
      case 'Rejected': return '#F44336';
      default: return '#757575';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Water': return '#2196F3';
      case 'Electricity': return '#FF9800';
      case 'Municipality': return '#4CAF50';
      default: return '#757575';
    }
  };

  const renderComplaintCard = ({ item }) => {
    if (!item) return null;
    
    return (
      <TouchableOpacity 
        style={styles.complaintCard}
        onPress={() => navigation.navigate('ComplaintDetail', { complaint: item })}
      >
        <ModernCard style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.categoryContainer}>
              <View style={[styles.categoryDot, { backgroundColor: getCategoryColor(item.category || 'Unknown') }]} />
              <Text style={styles.categoryText}>{item.category || 'Unknown'}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status || 'Submitted') }]}>
              <Text style={styles.statusText}>{item.status || 'Submitted'}</Text>
            </View>
          </View>
          
          <Text style={styles.cardTitle} numberOfLines={2}>
            {item.description || 'No description'}
          </Text>
          
          <View style={styles.cardFooter}>
            <View style={styles.userInfo}>
              <Ionicons name="person-circle-outline" size={16} color={theme.colors.textMuted} />
              <Text style={styles.userName}>{item.user?.full_name || 'Unknown User'}</Text>
            </View>
            <Text style={styles.timeText}>
              {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Unknown Date'}
            </Text>
          </View>
        </ModernCard>
      </TouchableOpacity>
    );
  };

  const renderEmptyList = () => (
    <LinearGradient
      colors={theme.gradients.glass}
      style={styles.emptyContainer}
    >
      <Ionicons name="rocket-outline" size={64} color={theme.colors.primaryLight} />
      <Text style={styles.emptyTitle}>🎆 Ready to Launch Change?</Text>
      <Text style={styles.emptyText}>
        Every great community starts with someone who cares.
        Be the first to report an issue and inspire others to follow!
      </Text>
      <TouchableOpacity 
        style={styles.inspirationButton}
        onPress={() => navigation.navigate('SubmitComplaint')}
      >
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.accent]}
          style={styles.inspirationButtonGradient}
        >
          <Text style={styles.inspirationButtonText}>✨ Start Your Impact Journey</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <Text style={styles.quickActionsTitle}>🚀 Quick Actions for Impact</Text>
      <View style={styles.quickActions}>
        <TouchableOpacity 
          style={styles.actionCard}
          onPress={() => navigation.navigate('SubmitComplaint')}
        >
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.primaryLight]}
            style={styles.actionGradient}
          >
            <Ionicons name="megaphone" size={32} color="#fff" />
            <Text style={styles.actionText}>� Report Issue</Text>
            <Text style={styles.actionSubtext}>Make a difference</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard}
          onPress={() => navigation.navigate('MyComplaints')}
        >
          <LinearGradient
            colors={[theme.colors.accent, '#059669']}
            style={styles.actionGradient}
          >
            <Ionicons name="document-text" size={32} color="#fff" />
            <Text style={styles.actionText}>📋 My Reports</Text>
            <Text style={styles.actionSubtext}>Track progress</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
      
      {/* Impact Statistics */}
      <LinearGradient
        colors={theme.gradients.glass}
        style={styles.impactCard}
      >
        <Text style={styles.impactTitle}>🎆 Your Community Impact</Text>
        <Text style={styles.impactText}>Together we've resolved 10,000+ issues and counting!</Text>
      </LinearGradient>
    </View>
  );

  const renderStats = () => (
    <View style={styles.statsContainer}>
      <ModernCard style={styles.statCard}>
        <Text style={styles.statNumber}>{filteredComplaints.length}</Text>
        <Text style={styles.statLabel}>Total Issues</Text>
        <Ionicons name="documents-outline" size={24} color={theme.colors.primary} />
      </ModernCard>

      <ModernCard style={styles.statCard}>
        <Text style={styles.statNumber}>
          {filteredComplaints.filter(c => c.status === 'In Progress').length}
        </Text>
        <Text style={styles.statLabel}>In Progress</Text>
        <Ionicons name="time-outline" size={24} color={theme.colors.warning} />
      </ModernCard>

      <ModernCard style={styles.statCard}>
        <Text style={styles.statNumber}>
          {filteredComplaints.filter(c => c.status === 'Resolved').length}
        </Text>
        <Text style={styles.statLabel}>Resolved</Text>
        <Ionicons name="checkmark-circle-outline" size={24} color={theme.colors.success} />
      </ModernCard>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      
      <LinearGradient
        colors={[theme.colors.background, '#1a1a2e', theme.colors.background]}
        style={styles.gradient}
      >
        {/* Modern Header with Inspiration */}
        <View style={styles.header}>
          <LinearGradient
            colors={theme.gradients.glass}
            style={styles.headerGradient}
          >
            <View style={styles.headerContent}>
              <View style={styles.greetingSection}>
                <Text style={styles.userName}>Welcome back, {user?.full_name || 'Changemaker'}! 👋</Text>
                <Text style={styles.motivationalSubtext}>Ready to make a difference?</Text>
              </View>
              <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Profile')}>
                <LinearGradient
                  colors={[theme.colors.primary, theme.colors.primaryLight, theme.colors.accent]}
                  style={styles.profileGradient}
                >
                  <Ionicons name="person" size={24} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </View>

          </LinearGradient>
        </View>

        <ScrollView 
          style={styles.content}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.primary}
            />
          }
        >
          {/* Quick Actions */}
          {renderQuickActions()}

          {/* Stats */}
          {renderStats()}

          {/* Recent Community Issues */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>🌍 Community Issues</Text>
              <Text style={styles.sectionSubtitle}>Stay connected with your neighborhood</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('MyComplaints')}>
              <LinearGradient
                colors={[theme.colors.primary, theme.colors.primaryLight]}
                style={styles.seeAllButton}
              >
                <Text style={styles.seeAllText}>View All</Text>
                <Ionicons name="arrow-forward" size={16} color="#ffffffff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {filteredComplaints.length > 0 ? (
            <FlatList
              data={filteredComplaints.slice(0, 5)}
              renderItem={renderComplaintCard}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <ModernCard style={styles.emptyCard}>
              <Ionicons name="document-outline" size={48} color={theme.colors.textMuted} />
              <Text style={styles.emptyTitle}>No issues reported yet</Text>
              <Text style={styles.emptySubtitle}>
                Start by reporting your first civic issue
              </Text>
              <ModernButton
                title="Report First Issue"
                onPress={() => navigation.navigate('SubmitComplaint')}
                style={styles.emptyButton}
              />
            </ModernCard>
          )}

          {/* Inspirational Quotes Section */}
          <View style={styles.quotesSection}>
            <InspirationalQuotes variant="banner" />
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  
  gradient: {
    flex: 1,
  },
  
  header: {
    paddingTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.sm,
  },
  
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  greeting: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  
  userName: {
    ...theme.typography.h3,
    color: theme.colors.text,
    fontWeight: '600',
  },
  
  profileButton: {
    borderRadius: 25,
    overflow: 'hidden',
  },
  
  profileGradient: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  
  actionCard: {
    flex: 1,
    marginRight: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
  },
  
  actionGradient: {
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
    alignItems: 'center',
    borderRadius: theme.borderRadius.lg,
  },
  
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: theme.spacing.sm,
  },
  
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  
  statCard: {
    flex: 1,
    marginRight: theme.spacing.sm,
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
  },
  
  statNumber: {
    ...theme.typography.h2,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  
  seeAllText: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  
  complaintCard: {
    marginBottom: theme.spacing.md,
  },
  
  card: {
    padding: theme.spacing.md,
  },
  
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: theme.spacing.sm,
  },
  
  categoryText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  
  cardTitle: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
    lineHeight: 22,
  },
  
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  userName: {
    color: theme.colors.textMuted,
    fontSize: 14,
    marginLeft: theme.spacing.xs,
  },
  
  timeText: {
    color: theme.colors.textMuted,
    fontSize: 12,
  },
  
  emptyCard: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  
  emptyTitle: {
    ...theme.typography.h2,
    color: theme.colors.text,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
    fontWeight: '700',
  },
  
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
    lineHeight: 22,
    paddingHorizontal: theme.spacing.lg,
  },
  
  emptySubtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  
  emptyButton: {
    paddingHorizontal: theme.spacing.xl,
  },
  
  // New motivational styles
  headerGradient: {
    padding: theme.spacing.lg,
    borderBottomLeftRadius: theme.borderRadius.lg,
    borderBottomRightRadius: theme.borderRadius.lg,
  },
  
  greetingSection: {
    flex: 1,
  },
  motivationalSubtext: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontWeight: '400',
    marginTop: theme.spacing.xs,
  },

  // Quotes Section
  quotesSection: {
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.lg,
  },
  
  quickActionsContainer: {
    marginBottom: theme.spacing.xl,
  },
  
  quickActionsTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
    textAlign: 'center',
  },
  
  actionSubtext: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    marginTop: theme.spacing.xs,
  },
  
  impactCard: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginTop: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '60',
    alignItems: 'center',
  },
  
  impactTitle: {
    ...theme.typography.h4,
    color: theme.colors.text,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  
  impactText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  
  sectionSubtitle: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
  
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    gap: theme.spacing.xs,
  },
  
  // Enhanced empty state
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '60',
  },
  
  inspirationButton: {
    marginTop: theme.spacing.xl,
  },
  
  inspirationButtonGradient: {
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  
  inspirationButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default HomeScreen;