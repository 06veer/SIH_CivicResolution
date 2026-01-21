import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Animated,
  Dimensions,
  RefreshControl,
} from 'react-native';
import {
  TextInput,
  Button,
  Text,
  Card,
  Surface,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../utils/AuthContext';
import InspirationalQuotes from '../components/InspirationalQuotes';
import ImpactDashboard from '../components/ImpactDashboard';
import { theme } from '../theme/theme';
import { complaintsAPI } from '../services/api';

const { width, height } = Dimensions.get('window');

const ProfileScreen = ({ navigation }) => {
  const { user, updateProfile, logout, loading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [animatedValue] = useState(new Animated.Value(0));
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    mobile_number: user?.mobile_number || '',
    address: user?.address || '',
  });
  const [errors, setErrors] = useState({});
  
  // Dynamic complaint statistics
  const [complaintStats, setComplaintStats] = useState({
    total: 0,
    resolved: 0,
    pending: 0,
    loading: true
  });

  // Fetch user complaint statistics
  const fetchComplaintStats = async () => {
    try {
      console.log('📊 Fetching complaint statistics...');
      const response = await complaintsAPI.getMyComplaints(1); // Get complaints
      
      if (response.data.success) {
        const complaints = response.data.data.complaints;
        const resolved = complaints.filter(c => 
          c.status === 'Resolved' || c.status === 'Completed'
        ).length;
        const pending = complaints.filter(c => 
          c.status === 'Submitted' || c.status === 'In Progress' || c.status === 'Under Review'
        ).length;
        
        setComplaintStats({
          total: complaints.length,
          resolved,
          pending,
          loading: false
        });
        
        console.log('✅ Stats loaded:', { total: complaints.length, resolved, pending });
      }
    } catch (error) {
      console.error('❌ Error fetching complaint stats:', error);
      setComplaintStats(prev => ({ ...prev, loading: false }));
    }
  };

  // Load stats when component mounts
  React.useEffect(() => {
    fetchComplaintStats();
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    } else if (formData.full_name.trim().length < 2) {
      newErrors.full_name = 'Full name must be at least 2 characters';
    }

    if (formData.mobile_number && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.mobile_number)) {
      newErrors.mobile_number = 'Please enter a valid mobile number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      await updateProfile(formData);
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    Animated.spring(animatedValue, {
      toValue: 1,
      useNativeDriver: false,
      tension: 100,
      friction: 8,
    }).start();
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      full_name: user?.full_name || '',
      mobile_number: user?.mobile_number || '',
      address: user?.address || '',
    });
    setErrors({});
    Animated.spring(animatedValue, {
      toValue: 0,
      useNativeDriver: false,
      tension: 100,
      friction: 8,
    }).start();
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const StatCard = ({ icon, label, value, color = theme.colors.primary }) => (
    <LinearGradient
      colors={theme.gradients.glass}
      style={styles.statCard}
    >
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </LinearGradient>
  );

  const ProfileField = ({ icon, label, value, onEdit, isEditable = true }) => (
    <TouchableOpacity
      style={styles.profileField}
      onPress={isEditable ? onEdit : null}
      activeOpacity={isEditable ? 0.7 : 1}
    >
      <LinearGradient
        colors={theme.gradients.glass}
        style={styles.fieldContainer}
      >
        <View style={styles.fieldIcon}>
          <Ionicons name={icon} size={20} color={theme.colors.primary} />
        </View>
        <View style={styles.fieldContent}>
          <Text style={styles.fieldLabel}>{label}</Text>
          <Text style={styles.fieldValue}>{value || 'Not provided'}</Text>
        </View>
        {isEditable && (
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
        )}
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={theme.gradients.background}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={complaintStats.loading}
              onRefresh={fetchComplaintStats}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          }
        >
          {/* Modern Header Section */}
          <LinearGradient
            colors={theme.gradients.modernHeader}
            style={styles.header}
          >
            <View style={styles.headerContent}>
              {/* Settings Button */}
              <TouchableOpacity 
                style={styles.settingsButton}
                onPress={() => navigation.navigate('Settings')}
              >
                <Ionicons name="settings-outline" size={24} color="white" />
              </TouchableOpacity>

              {/* Avatar and User Info */}
              <View style={styles.userSection}>
                <LinearGradient
                  colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                  style={styles.avatarContainer}
                >
                  <Ionicons name="person" size={48} color="white" />
                </LinearGradient>
                
                <Text style={styles.userName}>{user?.full_name}</Text>
                <Text style={styles.userEmail}>{user?.email}</Text>
                
                <View style={styles.userBadge}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  <Text style={styles.badgeText}>Community Champion</Text>
                </View>
              </View>

              {/* Quick Stats */}
              <View style={styles.statsContainer}>
                <StatCard 
                  icon="checkmark-circle" 
                  label="Resolved" 
                  value={complaintStats.loading ? '...' : complaintStats.resolved.toString()} 
                  color={theme.colors.success} 
                />
                <StatCard 
                  icon="time" 
                  label="Pending" 
                  value={complaintStats.loading ? '...' : complaintStats.pending.toString()} 
                  color={theme.colors.warning} 
                />
                <StatCard 
                  icon="bar-chart" 
                  label="Total" 
                  value={complaintStats.loading ? '...' : complaintStats.total.toString()} 
                  color={theme.colors.primary} 
                />
              </View>
            </View>
          </LinearGradient>

          {/* Quick Actions Section */}
          <View style={styles.quickActionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('SubmitComplaint')}
              >
                <LinearGradient
                  colors={theme.gradients.primary}
                  style={styles.actionButtonGradient}
                >
                  <Ionicons name="megaphone" size={24} color="white" />
                  <Text style={styles.actionButtonText}>Report Issue</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('MyComplaints')}
              >
                <LinearGradient
                  colors={theme.gradients.glass}
                  style={[styles.actionButtonGradient, styles.secondaryButton]}
                >
                  <Ionicons name="document-text" size={24} color={theme.colors.primary} />
                  <Text style={[styles.actionButtonText, { color: theme.colors.primary }]}>My Issues</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>

          {/* Profile Information Section */}
          <View style={styles.profileSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Profile Information</Text>
              <TouchableOpacity
                style={styles.editButton}
                onPress={isEditing ? handleCancel : handleEdit}
              >
                <Ionicons 
                  name={isEditing ? "close" : "pencil"} 
                  size={20} 
                  color={theme.colors.primary} 
                />
                <Text style={styles.editButtonText}>
                  {isEditing ? 'Cancel' : 'Edit'}
                </Text>
              </TouchableOpacity>
            </View>

            {isEditing ? (
              <Animated.View style={[styles.editForm, {
                opacity: animatedValue,
                transform: [{
                  translateY: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0]
                  })
                }]
              }]}>
                <LinearGradient
                  colors={theme.gradients.glass}
                  style={styles.formContainer}
                >
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Full Name</Text>
                    <TextInput
                      value={formData.full_name}
                      onChangeText={(value) => updateField('full_name', value)}
                      style={styles.textInput}
                      mode="outlined"
                      theme={{
                        colors: {
                          primary: theme.colors.primary,
                          background: theme.colors.surface,
                          text: theme.colors.text,
                          placeholder: theme.colors.textMuted,
                          outline: theme.colors.border,
                        }
                      }}
                    />
                    {errors.full_name && (
                      <Text style={styles.errorText}>{errors.full_name}</Text>
                    )}
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Mobile Number</Text>
                    <TextInput
                      value={formData.mobile_number}
                      onChangeText={(value) => updateField('mobile_number', value)}
                      style={styles.textInput}
                      mode="outlined"
                      keyboardType="phone-pad"
                      theme={{
                        colors: {
                          primary: theme.colors.primary,
                          background: theme.colors.surface,
                          text: theme.colors.text,
                          placeholder: theme.colors.textMuted,
                          outline: theme.colors.border,
                        }
                      }}
                    />
                    {errors.mobile_number && (
                      <Text style={styles.errorText}>{errors.mobile_number}</Text>
                    )}
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Address</Text>
                    <TextInput
                      value={formData.address}
                      onChangeText={(value) => updateField('address', value)}
                      style={styles.textInput}
                      mode="outlined"
                      multiline
                      numberOfLines={3}
                      theme={{
                        colors: {
                          primary: theme.colors.primary,
                          background: theme.colors.surface,
                          text: theme.colors.text,
                          placeholder: theme.colors.textMuted,
                          outline: theme.colors.border,
                        }
                      }}
                    />
                  </View>

                  <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSave}
                    disabled={loading}
                  >
                    <LinearGradient
                      colors={theme.gradients.primary}
                      style={styles.saveButtonGradient}
                    >
                      <Ionicons name="checkmark" size={20} color="white" />
                      <Text style={styles.saveButtonText}>
                        {loading ? 'Saving...' : 'Save Changes'}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </LinearGradient>
              </Animated.View>
            ) : (
              <View style={styles.profileFields}>
                <ProfileField
                  icon="person-outline"
                  label="Full Name"
                  value={user?.full_name}
                  onEdit={handleEdit}
                />
                <ProfileField
                  icon="mail-outline"
                  label="Email"
                  value={user?.email}
                  isEditable={false}
                />
                <ProfileField
                  icon="call-outline"
                  label="Mobile Number"
                  value={user?.mobile_number}
                  onEdit={handleEdit}
                />
                <ProfileField
                  icon="location-outline"
                  label="Address"
                  value={user?.address}
                  onEdit={handleEdit}
                />
              </View>
            )}
          </View>

          {/* Impact Dashboard */}
          <View style={styles.dashboardSection}>
            <Text style={styles.sectionTitle}>Your Impact</Text>
            <ImpactDashboard />
          </View>

          {/* Inspirational Quotes */}
          <View style={styles.quotesSection}>
            <InspirationalQuotes variant="card" />
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LinearGradient
              colors={theme.gradients.error}
              style={styles.logoutGradient}
            >
              <Ionicons name="log-out-outline" size={20} color="white" />
              <Text style={styles.logoutText}>Logout</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: theme.spacing.xl,
  },

  // Header Styles
  header: {
    paddingTop: 60,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    borderBottomLeftRadius: theme.borderRadius.xl,
    borderBottomRightRadius: theme.borderRadius.xl,
  },
  headerContent: {
    alignItems: 'center',
  },
  settingsButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: theme.spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: theme.borderRadius.md,
  },
  userSection: {
    alignItems: 'center',
    marginTop: theme.spacing.lg,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  userName: {
    ...theme.typography.h1,
    color: 'white',
    fontWeight: '700',
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
  },
  userEmail: {
    ...theme.typography.body,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  userBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.lg,
  },
  badgeText: {
    ...theme.typography.caption,
    color: 'white',
    fontWeight: '600',
  },

  // Stats Styles
  statsContainer: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    width: '100%',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  statValue: {
    ...theme.typography.h3,
    color: theme.colors.text,
    fontWeight: '700',
  },
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },

  // Profile Section Styles  
  profileSection: {
    margin: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.h2,
    color: theme.colors.text,
    fontWeight: '600',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.primary + '20',
    borderRadius: theme.borderRadius.md,
  },
  editButtonText: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: '600',
  },

  // Profile Fields Styles
  profileFields: {
    gap: theme.spacing.md,
  },
  profileField: {
    marginBottom: theme.spacing.sm,
  },
  fieldContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  fieldIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  fieldContent: {
    flex: 1,
  },
  fieldLabel: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    marginBottom: 2,
  },
  fieldValue: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '500',
  },

  // Edit Form Styles
  editForm: {
    marginTop: theme.spacing.lg,
  },
  formContainer: {
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  inputGroup: {
    marginBottom: theme.spacing.xl,
  },
  inputLabel: {
    ...theme.typography.subheading,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
    fontWeight: '600',
    marginLeft: theme.spacing.sm,
  },
  textInput: {
    backgroundColor: theme.colors.surface + '90',
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '40',
    fontSize: 16,
  },
  errorText: {
    ...theme.typography.caption,
    color: theme.colors.error,
    marginTop: theme.spacing.xs,
    marginLeft: theme.spacing.sm,
    fontWeight: '500',
  },

  // Button Styles
  saveButton: {
    marginTop: theme.spacing.md,
  },
  saveButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.sm,
  },
  saveButtonText: {
    ...theme.typography.button,
    color: 'white',
    fontWeight: '600',
  },

  // Quick Actions Styles
  quickActionsSection: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  actionButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.sm,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary + '40',
  },
  actionButtonText: {
    ...theme.typography.button,
    color: 'white',
    fontWeight: '600',
  },

  // Dashboard and Quotes Sections
  dashboardSection: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  quotesSection: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },

  // Logout Button
  logoutButton: {
    marginHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.lg,
  },
  logoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.sm,
  },
  logoutText: {
    ...theme.typography.button,
    color: 'white',
    fontWeight: '600',
  },
});

export default ProfileScreen;