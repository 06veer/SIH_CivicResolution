import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import {
  TextInput,
  Button,
  Text,
  Card,
  Title,
  Paragraph,
  HelperText,
  Surface,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../utils/AuthContext';
import InspirationalQuotes from '../components/InspirationalQuotes';
import ImpactDashboard from '../components/ImpactDashboard';
import { theme } from '../theme/theme';

const ProfileScreen = ({ navigation }) => {
  const { user, updateProfile, logout, loading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    mobile_number: user?.mobile_number || '',
    address: user?.address || '',
  });
  const [errors, setErrors] = useState({});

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

    const result = await updateProfile({
      full_name: formData.full_name,
      mobile_number: formData.mobile_number || undefined,
      address: formData.address || undefined,
    });

    if (result.success) {
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } else {
      Alert.alert('Error', result.message);
    }
  };

  const handleCancel = () => {
    setFormData({
      full_name: user?.full_name || '',
      mobile_number: user?.mobile_number || '',
      address: user?.address || '',
    });
    setErrors({});
    setIsEditing(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Modern Header Section */}
          <View style={styles.header}>
            <LinearGradient
              colors={['rgba(99, 102, 241, 0.2)', 'rgba(16, 185, 129, 0.2)']}
              style={styles.headerGradient}
            >
              <View style={styles.avatarContainer}>
                <LinearGradient
                  colors={theme.gradients.primary}
                  style={styles.avatarGradient}
                >
                  <Ionicons name="person" size={48} color="white" />
                </LinearGradient>
              </View>
              
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{user?.full_name}</Text>
                <Text style={styles.userEmail}>{user?.email}</Text>
                <View style={styles.userBadge}>
                  <Ionicons name="star" size={16} color={theme.colors.primaryLight} />
                  <Text style={styles.badgeText}>Community Champion</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.settingsButton}>
                <Ionicons name="settings-outline" size={24} color="white" />
              </TouchableOpacity>
            </LinearGradient>
          </View>

          {/* Inspirational Quote */}
          <InspirationalQuotes 
            variant="banner" 
            autoRotate={true} 
            duration={15000}
            style={styles.quotesSection}
          />

          {/* Impact Dashboard */}
          <ImpactDashboard style={styles.impactSection} />

          {/* Profile Information Card */}
          <LinearGradient
            colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
            style={styles.profileCard}
          >
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleContainer}>
                <Ionicons name="person-outline" size={24} color={theme.colors.primaryLight} />
                <Text style={styles.cardTitle}>Profile Information</Text>
              </View>
              {!isEditing && (
                <TouchableOpacity
                  onPress={() => setIsEditing(true)}
                  style={styles.editButton}
                >
                  <Ionicons name="create-outline" size={20} color={theme.colors.primaryLight} />
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              )}
            </View>

            {isEditing ? (
              <View style={styles.editForm}>
                <View style={styles.inputContainer}>
                  <Ionicons name="person-outline" size={20} color={theme.colors.primaryLight} />
                  <TextInput
                    label="Full Name"
                    value={formData.full_name}
                    onChangeText={(value) => handleInputChange('full_name', value)}
                    mode="outlined"
                    style={styles.modernInput}
                    error={!!errors.full_name}
                    theme={{ colors: { primary: theme.colors.primaryLight } }}
                  />
                </View>
                <HelperText type="error" visible={!!errors.full_name}>
                  {errors.full_name}
                </HelperText>

                <View style={styles.inputContainer}>
                  <Ionicons name="call-outline" size={20} color={theme.colors.primaryLight} />
                  <TextInput
                    label="Mobile Number"
                    value={formData.mobile_number}
                    onChangeText={(value) => handleInputChange('mobile_number', value)}
                    keyboardType="phone-pad"
                    mode="outlined"
                    style={styles.modernInput}
                    error={!!errors.mobile_number}
                    theme={{ colors: { primary: theme.colors.primaryLight } }}
                  />
                </View>
                <HelperText type="error" visible={!!errors.mobile_number}>
                  {errors.mobile_number}
                </HelperText>

                <View style={styles.inputContainer}>
                  <Ionicons name="location-outline" size={20} color={theme.colors.primaryLight} />
                  <TextInput
                    label="Address"
                    value={formData.address}
                    onChangeText={(value) => handleInputChange('address', value)}
                    mode="outlined"
                    style={styles.modernInput}
                    multiline
                    numberOfLines={3}
                    theme={{ colors: { primary: theme.colors.primaryLight } }}
                  />
                </View>

                <View style={styles.editActions}>
                  <TouchableOpacity
                    onPress={handleCancel}
                    style={styles.cancelButton}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  
                  <LinearGradient
                    colors={theme.gradients.primary}
                    style={styles.saveButton}
                  >
                    <TouchableOpacity
                      onPress={handleSave}
                      disabled={loading}
                      style={styles.saveButtonTouchable}
                    >
                      <Ionicons name="checkmark" size={20} color="white" />
                      <Text style={styles.saveButtonText}>
                        {loading ? 'Saving...' : 'Save'}
                      </Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
              </View>
            ) : (
              <View style={styles.profileInfo}>
                <View style={styles.infoRow}>
                  <View style={styles.infoIcon}>
                    <Ionicons name="person" size={20} color={theme.colors.primaryLight} />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Full Name</Text>
                    <Text style={styles.infoValue}>{user?.full_name}</Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.infoIcon}>
                    <Ionicons name="mail" size={20} color={theme.colors.primaryLight} />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Email</Text>
                    <Text style={styles.infoValue}>{user?.email}</Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.infoIcon}>
                    <Ionicons name="call" size={20} color={theme.colors.primaryLight} />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Mobile Number</Text>
                    <Text style={styles.infoValue}>
                      {user?.mobile_number || 'Not provided'}
                    </Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.infoIcon}>
                    <Ionicons name="location" size={20} color={theme.colors.primaryLight} />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Address</Text>
                    <Text style={styles.infoValue}>
                      {user?.address || 'Not provided'}
                    </Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.infoIcon}>
                    <Ionicons name="calendar" size={20} color={theme.colors.primaryLight} />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Member Since</Text>
                    <Text style={styles.infoValue}>
                      {new Date(user?.createdAt).toLocaleDateString()}
                    </Text>
                  </View>
                </View>
              </View>
            )}
          </LinearGradient>

          {/* Action Buttons */}
          <View style={styles.actionsSection}>
            <TouchableOpacity
              onPress={() => navigation.navigate('MyComplaints')}
              style={styles.actionCard}
            >
              <LinearGradient
                colors={['rgba(99, 102, 241, 0.1)', 'rgba(99, 102, 241, 0.05)']}
                style={styles.actionCardGradient}
              >
                <Ionicons name="list-outline" size={24} color={theme.colors.primaryLight} />
                <Text style={styles.actionCardTitle}>My Issues</Text>
                <Text style={styles.actionCardSubtitle}>View your reported issues</Text>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Settings')}
              style={styles.actionCard}
            >
              <LinearGradient
                colors={['rgba(16, 185, 129, 0.1)', 'rgba(16, 185, 129, 0.05)']}
                style={styles.actionCardGradient}
              >
                <Ionicons name="settings-outline" size={24} color={theme.colors.secondary} />
                <Text style={styles.actionCardTitle}>Settings</Text>
                <Text style={styles.actionCardSubtitle}>App preferences & privacy</Text>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleLogout}
              style={styles.logoutCard}
            >
              <LinearGradient
                colors={['rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.05)']}
                style={styles.actionCardGradient}
              >
                <Ionicons name="log-out-outline" size={24} color="#EF4444" />
                <Text style={[styles.actionCardTitle, { color: '#EF4444' }]}>Logout</Text>
                <Text style={styles.actionCardSubtitle}>Sign out of your account</Text>
                <Ionicons name="chevron-forward" size={20} color="#EF4444" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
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
    flexGrow: 1,
    paddingBottom: theme.spacing.xl,
  },

  // Header Styles
  header: {
    marginBottom: theme.spacing.xl,
  },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    marginRight: theme.spacing.lg,
  },
  avatarGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    ...theme.typography.h2,
    color: 'white',
    fontWeight: '700',
    marginBottom: theme.spacing.xs,
  },
  userEmail: {
    ...theme.typography.body,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: theme.spacing.sm,
  },
  userBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    alignSelf: 'flex-start',
    gap: 4,
  },
  badgeText: {
    ...theme.typography.caption,
    color: 'white',
    fontWeight: '600',
  },
  settingsButton: {
    padding: theme.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: theme.borderRadius.sm,
  },

  // Section Styles
  quotesSection: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  impactSection: {
    marginBottom: theme.spacing.lg,
  },

  // Profile Card Styles
  profileCard: {
    marginHorizontal: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginBottom: theme.spacing.xl,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  cardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  cardTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    fontWeight: '600',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    gap: 4,
  },
  editButtonText: {
    ...theme.typography.body,
    color: theme.colors.primaryLight,
    fontWeight: '600',
  },

  // Profile Info Styles
  profileInfo: {
    gap: theme.spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
  },
  infoIcon: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: 4,
    fontWeight: '500',
  },
  infoValue: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '500',
  },

  // Edit Form Styles
  editForm: {
    gap: theme.spacing.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  modernInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  editActions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  cancelButton: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
  },
  cancelButtonText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    borderRadius: theme.borderRadius.md,
  },
  saveButtonTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  saveButtonText: {
    ...theme.typography.body,
    color: 'white',
    fontWeight: '600',
  },

  // Actions Section Styles
  actionsSection: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  actionCard: {
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
  },
  actionCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.md,
  },
  actionCardTitle: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '600',
    flex: 1,
  },
  actionCardSubtitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    flex: 2,
  },
  logoutCard: {
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    marginTop: theme.spacing.md,
  },
});

export default ProfileScreen;