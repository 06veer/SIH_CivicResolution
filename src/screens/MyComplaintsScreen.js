import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
  TouchableOpacity,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Chip,
  Text,
  Surface,
  Button,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { complaintsAPI } from '../services/api';
import { theme } from '../theme/theme';

const MyComplaintsScreen = ({ navigation }) => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Load complaints when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadMyComplaints();
    }, [])
  );

  const loadMyComplaints = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading my complaints...');
      const response = await complaintsAPI.getMyComplaints(1);
      
      console.log('📋 API Response:', {
        status: response.status,
        success: response.data?.success,
        complaintsCount: response.data?.data?.complaints?.length || 0,
        responseData: response.data
      });
      
      if (response.data.success) {
        setComplaints(response.data.data.complaints || []);
        console.log('✅ Complaints loaded successfully:', response.data.data.complaints?.length || 0);
      } else {
        console.log('❌ API returned success: false');
        Alert.alert('Info', response.data.message || 'No complaints found');
      }
    } catch (error) {
      console.error('❌ Load my complaints error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      Alert.alert('Error', `Failed to load your complaints: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMyComplaints();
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

  const getStatusDescription = (status) => {
    switch (status) {
      case 'Submitted': return 'Your complaint has been received and is being reviewed.';
      case 'In Progress': return 'We are working on resolving your complaint.';
      case 'Resolved': return 'Your complaint has been successfully resolved.';
      case 'Rejected': return 'Your complaint has been reviewed and rejected.';
      default: return 'Status unknown.';
    }
  };

  const renderComplaintCard = ({ item }) => (
    <Card style={styles.card} onPress={() => navigation.navigate('ComplaintDetail', { complaint: item })}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <Chip 
            mode="outlined" 
            style={[styles.categoryChip, { borderColor: getCategoryColor(item.category) }]}
            textStyle={{ color: getCategoryColor(item.category) }}
          >
            {item.category}
          </Chip>
          <Chip 
            mode="flat" 
            style={[styles.statusChip, { backgroundColor: getStatusColor(item.status) }]}
            textStyle={{ color: '#fff' }}
          >
            {item.status}
          </Chip>
        </View>
        
        <Title style={styles.description} numberOfLines={2}>
          {item.description}
        </Title>
        
        <Paragraph style={styles.statusDescription}>
          {getStatusDescription(item.status)}
        </Paragraph>
        
        <View style={styles.metadata}>
          <Paragraph style={styles.date}>
            Submitted: {new Date(item.createdAt).toLocaleDateString()}
          </Paragraph>
          <Paragraph style={styles.date}>
            {new Date(item.createdAt).toLocaleTimeString()}
          </Paragraph>
        </View>

        {item.status === 'Resolved' && (
          <View style={styles.resolvedBanner}>
            <Text style={styles.resolvedText}>✓ Issue Resolved</Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const renderEmptyList = () => (
    <LinearGradient
      colors={theme.gradients.glass}
      style={styles.emptyContainer}
    >
      <View style={styles.emptyContent}>
        <Ionicons 
          name="document-text-outline" 
          size={80} 
          color={theme.colors.primaryLight} 
          style={styles.emptyIcon}
        />
        <Text style={styles.emptyTitle}>No Complaints Yet</Text>
        <Text style={styles.emptyText}>
          🌟 Ready to make a difference? Your voice matters in building a better community!
        </Text>
        <Text style={styles.emptySubtext}>
          Start by reporting your first community issue and help create positive change.
        </Text>
        
        <TouchableOpacity
          onPress={() => navigation.navigate('SubmitComplaint')}
          style={styles.emptyButton}
        >
          <LinearGradient
            colors={theme.gradients.primary}
            style={styles.emptyButtonGradient}
          >
            <Ionicons name="add" size={24} color="white" />
            <Text style={styles.emptyButtonText}>Report Your First Issue</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        <View style={styles.motivationalBadges}>
          <View style={styles.motivationalBadge}>
            <Text style={styles.badgeEmoji}>🏆</Text>
            <Text style={styles.badgeText}>Be a Change Maker</Text>
          </View>
          <View style={styles.motivationalBadge}>
            <Text style={styles.badgeEmoji}>🤝</Text>
            <Text style={styles.badgeText}>Help Your Community</Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );

  const getComplaintStats = () => {
    const total = complaints.length;
    const submitted = complaints.filter(c => c.status === 'Submitted').length;
    const inProgress = complaints.filter(c => c.status === 'In Progress').length;
    const resolved = complaints.filter(c => c.status === 'Resolved').length;
    const rejected = complaints.filter(c => c.status === 'Rejected').length;

    return { total, submitted, inProgress, resolved, rejected };
  };

  const stats = getComplaintStats();

  return (
    <LinearGradient
      colors={theme.gradients.background}
      style={styles.container}
    >
      {complaints.length > 0 && (
        <LinearGradient
          colors={theme.gradients.glass}
          style={styles.statsContainer}
        >
          <View style={styles.statsHeader}>
            <Ionicons name="analytics" size={24} color={theme.colors.primaryLight} />
            <Text style={styles.statsTitle}>Your Impact Summary</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.total}</Text>
              <Text style={styles.statLabel}>Total</Text>
              <Ionicons name="document-text" size={16} color={theme.colors.textSecondary} />
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#2196F3' }]}>{stats.submitted}</Text>
              <Text style={styles.statLabel}>Submitted</Text>
              <Ionicons name="time" size={16} color="#2196F3" />
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#FF9800' }]}>{stats.inProgress}</Text>
              <Text style={styles.statLabel}>In Progress</Text>
              <Ionicons name="construct" size={16} color="#FF9800" />
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#4CAF50' }]}>{stats.resolved}</Text>
              <Text style={styles.statLabel}>Resolved</Text>
              <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
            </View>
          </View>
        </LinearGradient>
      )}

      <FlatList
        data={complaints}
        renderItem={renderComplaintCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primaryLight]}
            progressBackgroundColor="rgba(255, 255, 255, 0.1)"
          />
        }
        ListEmptyComponent={!loading ? renderEmptyList : null}
        showsVerticalScrollIndicator={false}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  // Stats Section
  statsContainer: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  statsTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statNumber: {
    ...theme.typography.h2,
    fontWeight: '700',
    color: theme.colors.text,
  },
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },

  // List Styles
  listContainer: {
    padding: theme.spacing.lg,
    paddingBottom: 100,
  },
  card: {
    marginBottom: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  categoryChip: {
    alignSelf: 'flex-start',
  },
  statusChip: {
    alignSelf: 'flex-end',
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
    lineHeight: 22,
  },
  statusDescription: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: theme.spacing.md,
  },
  metadata: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  resolvedBanner: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    marginTop: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.3)',
  },
  resolvedText: {
    color: '#4CAF50',
    fontWeight: '600',
    ...theme.typography.body,
  },

  // Empty State Styles
  emptyContainer: {
    flex: 1,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    margin: theme.spacing.lg,
  },
  emptyContent: {
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyIcon: {
    marginBottom: theme.spacing.lg,
    opacity: 0.8,
  },
  emptyTitle: {
    ...theme.typography.h2,
    color: theme.colors.text,
    fontWeight: '700',
    marginBottom: theme.spacing.md,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
    lineHeight: 24,
    fontWeight: '500',
  },
  emptySubtext: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
    lineHeight: 20,
    paddingHorizontal: theme.spacing.md,
  },
  emptyButton: {
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
  },
  emptyButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.sm,
  },
  emptyButtonText: {
    ...theme.typography.body,
    color: 'white',
    fontWeight: '600',
  },
  motivationalBadges: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  motivationalBadge: {
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    minWidth: 100,
  },
  badgeEmoji: {
    fontSize: 28,
    marginBottom: theme.spacing.xs,
  },
  badgeText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default MyComplaintsScreen;