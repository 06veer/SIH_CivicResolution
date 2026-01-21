import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ModernCard } from '../components/ModernComponents';
import { theme } from '../theme/theme';

const ComplaintDetailScreen = ({ route, navigation }) => {
  const { complaint } = route.params;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'submitted':
        return theme.colors.warning;
      case 'in progress':
        return theme.colors.info;
      case 'resolved':
        return theme.colors.success;
      default:
        return theme.colors.primary;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'critical':
        return theme.colors.error;
      case 'high':
        return '#FF6B6B';
      case 'medium':
        return theme.colors.warning;
      case 'low':
        return theme.colors.success;
      default:
        return theme.colors.primary;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />
      
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.primaryDark]}
        locations={[0, 1]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Complaint Details</Text>
          <Text style={styles.complaintId}>#{complaint.id}</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <ModernCard style={styles.card}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category</Text>
            <View style={[styles.categoryBadge, { backgroundColor: theme.colors.primary + '20' }]}>
              <Ionicons 
                name={
                  complaint.category === 'Water' ? 'water' :
                  complaint.category === 'Electricity' ? 'flash' : 'business'
                } 
                size={20} 
                color={theme.colors.primary} 
              />
              <Text style={[styles.categoryText, { color: theme.colors.primary }]}>
                {complaint.category}
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Status</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(complaint.status) }]}>
              <Text style={styles.statusText}>{complaint.status || 'Submitted'}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Priority</Text>
            <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(complaint.priority) }]}>
              <Text style={styles.priorityText}>{complaint.priority || 'Medium'}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{complaint.description}</Text>
          </View>

          {complaint.assigned_department && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Assigned Department</Text>
              <Text style={styles.departmentText}>{complaint.assigned_department}</Text>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Submitted On</Text>
            <Text style={styles.dateText}>
              {new Date(complaint.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </Text>
          </View>

          {complaint.updatedAt && complaint.updatedAt !== complaint.createdAt && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Last Updated</Text>
              <Text style={styles.dateText}>
                {new Date(complaint.updatedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </Text>
            </View>
          )}
        </ModernCard>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  complaintId: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 8,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  priorityText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.text,
  },
  departmentText: {
    fontSize: 16,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  dateText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
});

export default ComplaintDetailScreen;