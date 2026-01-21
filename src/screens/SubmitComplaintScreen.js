import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { complaintsAPI } from '../services/api';
import { ModernButton, ModernInput, ModernCard } from '../components/ModernComponents';
import { theme } from '../theme/theme';

const CATEGORIES = ['Water', 'Electricity', 'Municipality'];

const SubmitComplaintScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    location: null,
    images: [], // Support multiple images
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    // Request location permission
    const { status: locationStatus } = await Location.requestForegroundPermissionsAsync();
    if (locationStatus !== 'granted') {
      Alert.alert('Permission Required', 'Location permission is required to submit complaints.');
    }

    // Request camera permission
    const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
    if (cameraStatus !== 'granted') {
      Alert.alert('Permission Required', 'Camera permission is required to take photos.');
    }
  };

  const getCurrentLocation = async () => {
    try {
      setLocationLoading(true);
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      
      setFormData(prev => ({
        ...prev,
        location: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        }
      }));

      // Clear location error if it exists
      if (errors.location) {
        setErrors(prev => ({
          ...prev,
          location: ''
        }));
      }
    } catch (error) {
      console.error('Location error:', error);
      Alert.alert('Location Error', 'Unable to get your current location. Please enable location services and try again.');
    } finally {
      setLocationLoading(false);
    }
  };

  const addPhoto = async () => {
    if (formData.images.length >= 3) {
      Alert.alert('Limit Reached', 'You can only attach up to 3 photos per complaint.');
      return;
    }
    await takePhoto();
  };

  const takePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: false, // Disable editing to avoid crop interface
        quality: 0.8,
      });

      if (!result.canceled) {
        const photoData = {
          uri: result.assets[0].uri,
          type: 'image/jpeg',
          name: `complaint-photo-${Date.now()}.jpg`,
          timestamp: new Date().toISOString(),
        };

        setFormData(prev => ({
          ...prev,
          images: [...prev.images, photoData]
        }));
      }
    } catch (error) {
      console.error('Camera error:', error);
      Alert.alert('Error', 'Unable to take photo. Please try again.');
    }
  };

  const removePhoto = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    if (!formData.location) {
      newErrors.location = 'Location is required';
    }

    if (!formData.images || formData.images.length === 0) {
      newErrors.images = 'At least one photo is required to document the issue';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);

      const complaintData = {
        category: formData.category,
        description: formData.description.trim(),
        location: `${formData.location.latitude},${formData.location.longitude}`,
        images: formData.images, // Multiple images
      };

      const response = await complaintsAPI.create(complaintData);

      if (response.data.success) {
        Alert.alert(
          'Success',
          'Your complaint has been submitted successfully!',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      }
    } catch (error) {
      console.error('Submit complaint error:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        response: error.response?.data,
        status: error.response?.status,
        config: {
          url: error.config?.url,
          method: error.config?.method,
          headers: error.config?.headers,
        }
      });
      
      let errorMessage = 'Failed to submit complaint. Please try again.';
      if (error.message === 'Network Error') {
        errorMessage = 'Network error. Please check your internet connection and try again.';
      } else if (error.response?.status === 401) {
        errorMessage = 'Session expired. Please log in again.';
        // Could navigate to login screen here
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user makes changes
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  return (
    <LinearGradient
      colors={['#0a0a0b', '#1a1a1b']}
      locations={[0, 1]}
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
          {/* Modern Header */}
          <LinearGradient
            colors={theme.gradients.modernHeader}
            style={styles.modernHeader}
          >
            <View style={styles.headerContent}>
              <Ionicons name="megaphone" size={32} color="white" />
              <Text style={styles.modernTitle}>Report an Issue</Text>
              <Text style={styles.headerSubtitle}>Help improve your community</Text>
            </View>
          </LinearGradient>

          <LinearGradient
            colors={theme.gradients.glass}
            style={styles.modernCard}
          >
              {/* Modern Category Selection */}
              <View style={styles.sectionContainer}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="apps" size={20} color={theme.colors.primary} />
                  <Text style={styles.modernLabel}>Category *</Text>
                </View>
                <TouchableOpacity
                  onPress={() => setMenuVisible(!menuVisible)}
                  style={[styles.modernCategorySelector, errors.category && styles.errorBorder]}
                >
                  <View style={styles.categoryContent}>
                    <Ionicons 
                      name={formData.category === 'Water' ? 'water' : formData.category === 'Electricity' ? 'flash' : formData.category === 'Municipality' ? 'business' : 'apps'} 
                      size={20} 
                      color={formData.category ? theme.colors.primary : theme.colors.textMuted} 
                    />
                    <Text style={formData.category ? styles.modernSelectedCategory : styles.modernPlaceholder}>
                      {formData.category || 'Select Category'}
                    </Text>
                  </View>
                  <Ionicons name={menuVisible ? "chevron-up" : "chevron-down"} size={20} color={theme.colors.textMuted} />
                </TouchableOpacity>
              </View>
              
              {menuVisible && (
                <LinearGradient
                  colors={theme.gradients.glass}
                  style={styles.modernCategoryDropdown}
                >
                  {CATEGORIES.map((category) => (
                    <TouchableOpacity
                      key={category}
                      onPress={() => {
                        handleInputChange('category', category);
                        setMenuVisible(false);
                      }}
                      style={styles.modernCategoryItem}
                    >
                      <Ionicons 
                        name={category === 'Water' ? 'water' : category === 'Electricity' ? 'flash' : 'business'} 
                        size={18} 
                        color={theme.colors.primary} 
                      />
                      <Text style={styles.modernCategoryItemText}>{category}</Text>
                    </TouchableOpacity>
                  ))}
                </LinearGradient>
              )}
              {errors.category && (
                <Text style={styles.errorText}>{errors.category}</Text>
              )}

              {/* Modern Description */}
              <View style={styles.sectionContainer}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="document-text" size={20} color={theme.colors.primary} />
                  <Text style={styles.modernLabel}>Description *</Text>
                </View>
                <LinearGradient
                  colors={[theme.colors.surface + '80', theme.colors.surface + '60']}
                  style={styles.modernInputContainer}
                >
                  <ModernInput
                    placeholder="Describe the issue in detail..."
                    value={formData.description}
                    onChangeText={(value) => handleInputChange('description', value)}
                    multiline
                    numberOfLines={4}
                    style={[styles.modernInput, errors.description && styles.errorBorder]}
                  />
                </LinearGradient>
              </View>
              {errors.description && (
                <Text style={styles.errorText}>{errors.description}</Text>
              )}

              {/* Modern Location */}
              <View style={styles.sectionContainer}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="location" size={20} color={theme.colors.primary} />
                  <Text style={styles.modernLabel}>Location (GPS) *</Text>
                </View>
                <Text style={styles.modernSubLabel}>Your exact GPS location will be captured for authenticity</Text>
                <LinearGradient
                  colors={formData.location ? theme.gradients.success : theme.gradients.glass}
                  style={styles.modernLocationButton}
                >
                  <TouchableOpacity
                    onPress={getCurrentLocation}
                    disabled={locationLoading}
                    style={styles.locationButtonContent}
                  >
                    <Ionicons 
                      name={formData.location ? "checkmark-circle" : locationLoading ? "refresh" : "location"} 
                      size={24} 
                      color={formData.location ? "white" : theme.colors.primary} 
                    />
                    <Text style={[styles.locationButtonText, formData.location && styles.locationCapturedText]}>
                      {locationLoading ? 'Capturing Location...' : 
                       formData.location ? 'Location Captured ✓' : 'Capture Current Location'}
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
                {formData.location && (
                  <LinearGradient
                    colors={theme.gradients.glass}
                    style={styles.modernLocationChip}
                  >
                    <Ionicons name="pin" size={18} color={theme.colors.success} />
                    <Text style={styles.modernLocationText}>
                      {`${formData.location.latitude.toFixed(6)}, ${formData.location.longitude.toFixed(6)}`}
                    </Text>
                  </LinearGradient>
                )}
                {errors.location && (
                  <Text style={styles.errorText}>{errors.location}</Text>
                )}
              </View>

              {/* Modern Photo Upload */}
              <View style={styles.sectionContainer}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="camera" size={20} color={theme.colors.primary} />
                  <Text style={styles.modernLabel}>Evidence Photos ({formData.images.length}/3) *</Text>
                </View>
                <Text style={styles.modernSubLabel}>Take at least 1 photo to document the issue (Required)</Text>
                
                {formData.images.length < 3 && (
                  <LinearGradient
                    colors={theme.gradients.glass}
                    style={styles.modernCameraButton}
                  >
                    <TouchableOpacity
                      onPress={addPhoto}
                      style={styles.cameraButtonContent}
                    >
                      <Ionicons name="camera-outline" size={32} color={theme.colors.primary} />
                      <Text style={styles.cameraButtonText}>Take Photo</Text>
                      <Text style={styles.cameraButtonSubtext}>Tap to capture evidence</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                )}

                {/* Modern Photo Gallery */}
                {formData.images.map((photo, index) => (
                  <LinearGradient
                    key={index}
                    colors={theme.gradients.glass}
                    style={styles.modernPhotoContainer}
                  >
                    <View style={styles.modernPhotoWrapper}>
                      <Image source={{ uri: photo.uri }} style={styles.modernPhoto} />
                      
                      {/* Photo info overlay */}
                      <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.modernPhotoOverlay}
                      >
                        <View style={styles.photoInfo}>
                          <Ionicons name="time" size={14} color="white" />
                          <Text style={styles.modernTimestampText}>
                            {new Date(photo.timestamp).toLocaleString()}
                          </Text>
                        </View>
                      </LinearGradient>
                    </View>
                    
                    <TouchableOpacity
                      onPress={() => removePhoto(index)}
                      style={styles.modernRemoveButton}
                    >
                      <LinearGradient
                        colors={theme.gradients.error}
                        style={styles.removeButtonGradient}
                      >
                        <Ionicons name="trash" size={16} color="white" />
                      </LinearGradient>
                    </TouchableOpacity>
                  </LinearGradient>
                ))}
                {errors.images && (
                  <Text style={styles.errorText}>{errors.images}</Text>
                )}
              </View>

              {/* Modern Submit Button */}
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={loading}
                style={styles.modernSubmitButton}
              >
                <LinearGradient
                  colors={loading ? theme.gradients.glass : theme.gradients.primary}
                  style={styles.submitButtonGradient}
                >
                  {loading ? (
                    <Ionicons name="refresh" size={24} color="white" />
                  ) : (
                    <Ionicons name="send" size={24} color="white" />
                  )}
                  <Text style={styles.modernSubmitText}>
                    {loading ? 'Submitting...' : 'Submit Complaint'}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
          </LinearGradient>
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

  // Modern Header Styles
  modernHeader: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
    paddingHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.xl,
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.lg,
  },
  headerContent: {
    alignItems: 'center',
  },
  modernTitle: {
    ...theme.typography.h2,
    color: 'white',
    fontWeight: '700',
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
  headerSubtitle: {
    ...theme.typography.body,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: theme.spacing.xs,
  },

  // Modern Card
  modernCard: {
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '40',
  },

  // Section Styles
  sectionContainer: {
    marginBottom: theme.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  modernLabel: {
    ...theme.typography.subheading,
    color: theme.colors.text,
    fontWeight: '600',
  },
  modernSubLabel: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.md,
    marginLeft: theme.spacing.lg,
  },

  // Category Selector
  modernCategorySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.surface + '80',
    borderWidth: 1,
    borderColor: theme.colors.border + '60',
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  categoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  modernSelectedCategory: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  modernPlaceholder: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
  },

  // Dropdown
  modernCategoryDropdown: {
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '60',
    marginTop: theme.spacing.sm,
    overflow: 'hidden',
  },
  modernCategoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border + '30',
  },
  modernCategoryItemText: {
    ...theme.typography.body,
    color: theme.colors.text,
  },

  // Input Container
  modernInputContainer: {
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '60',
    overflow: 'hidden',
  },
  modernInput: {
    backgroundColor: 'transparent',
  },

  // Location Button
  modernLocationButton: {
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '60',
    marginBottom: theme.spacing.md,
  },
  locationButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  locationButtonText: {
    ...theme.typography.button,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  locationCapturedText: {
    color: 'white',
  },

  // Location Chip
  modernLocationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.success + '40',
    alignSelf: 'flex-start',
    gap: theme.spacing.sm,
  },
  modernLocationText: {
    ...theme.typography.caption,
    color: theme.colors.text,
    fontFamily: 'monospace',
  },

  // Camera Button
  modernCameraButton: {
    borderRadius: theme.borderRadius.xl,
    borderWidth: 2,
    borderColor: theme.colors.primary + '40',
    borderStyle: 'dashed',
    marginBottom: theme.spacing.lg,
  },
  cameraButtonContent: {
    alignItems: 'center',
    padding: theme.spacing.xxl,
    gap: theme.spacing.sm,
  },
  cameraButtonText: {
    ...theme.typography.subheading,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  cameraButtonSubtext: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
  },

  // Photo Container
  modernPhotoContainer: {
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.border + '40',
  },
  modernPhotoWrapper: {
    position: 'relative',
  },
  modernPhoto: {
    width: '100%',
    height: 200,
    backgroundColor: theme.colors.surface,
  },
  modernPhotoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.md,
  },
  photoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  modernTimestampText: {
    ...theme.typography.caption,
    color: 'white',
    fontSize: 11,
  },
  modernRemoveButton: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.sm,
    borderRadius: 20,
    overflow: 'hidden',
  },
  removeButtonGradient: {
    padding: theme.spacing.sm,
  },

  // Submit Button
  modernSubmitButton: {
    marginTop: theme.spacing.xl,
  },
  submitButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.md,
  },
  modernSubmitText: {
    ...theme.typography.button,
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },

  // Error and validation
  errorText: {
    ...theme.typography.caption,
    color: theme.colors.error,
    marginTop: theme.spacing.xs,
    marginLeft: theme.spacing.sm,
  },
  errorBorder: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },
});

export default SubmitComplaintScreen;