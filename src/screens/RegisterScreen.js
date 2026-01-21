import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Text,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../utils/AuthContext';
import { ModernButton, ModernInput, ModernCard } from '../components/ModernComponents';
import { theme } from '../theme/theme';

const RegisterScreen = ({ navigation }) => {
  const { register, loading } = useAuth();
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirmPassword: '',
    mobile_number: '',
    address: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    } else if (formData.full_name.trim().length < 2) {
      newErrors.full_name = 'Full name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (formData.mobile_number && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.mobile_number)) {
      newErrors.mobile_number = 'Please enter a valid mobile number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    const registrationData = {
      full_name: formData.full_name,
      email: formData.email,
      password: formData.password,
      mobile_number: formData.mobile_number || undefined,
      address: formData.address || undefined,
    };

    const result = await register(registrationData);
    
    if (!result.success) {
      Alert.alert('Registration Failed', result.message);
    }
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
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      
      <LinearGradient
        colors={[theme.colors.background, '#1a1a2e', theme.colors.background]}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoidingView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <LinearGradient
                  colors={[theme.colors.primary, theme.colors.primaryLight]}
                  style={styles.logoGradient}
                >
                  <Ionicons name="person-add" size={32} color="#fff" />
                </LinearGradient>
              </View>
              
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>
                Join the community and help make your city better
              </Text>
            </View>

            {/* Registration Form */}
            <ModernCard style={styles.card}>
              <ModernInput
                label="Full Name"
                value={formData.full_name}
                onChangeText={(value) => handleInputChange('full_name', value)}
                placeholder="Tyler Durden"
                error={errors.full_name}
                icon={<Ionicons name="person-outline" size={20} color={theme.colors.textMuted} />}
              />

              <ModernInput
                label="Email Address"
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="projectmayhem@fc.com"
                error={errors.email}
                icon={<Ionicons name="mail-outline" size={20} color={theme.colors.textMuted} />}
              />

              <ModernInput
                label="Mobile Number"
                value={formData.mobile_number}
                onChangeText={(value) => handleInputChange('mobile_number', value)}
                keyboardType="phone-pad"
                placeholder="+1 (555) 123-4567"
                error={errors.mobile_number}
                icon={<Ionicons name="call-outline" size={20} color={theme.colors.textMuted} />}
              />

              <ModernInput
                label="Address"
                value={formData.address}
                onChangeText={(value) => handleInputChange('address', value)}
                placeholder="1537 Paper Street, Bradford, DE 19808"
                multiline
                icon={<Ionicons name="location-outline" size={20} color={theme.colors.textMuted} />}
              />

              <ModernInput
                label="Password"
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                secureTextEntry
                placeholder="••••••••"
                error={errors.password}
                icon={<Ionicons name="lock-closed-outline" size={20} color={theme.colors.textMuted} />}
              />

              <ModernInput
                label="Confirm Password"
                value={formData.confirmPassword}
                onChangeText={(value) => handleInputChange('confirmPassword', value)}
                secureTextEntry
                placeholder="••••••••"
                error={errors.confirmPassword}
                icon={<Ionicons name="lock-closed-outline" size={20} color={theme.colors.textMuted} />}
              />

              <ModernButton
                title="Create Account →"
                onPress={handleRegister}
                loading={loading}
                style={styles.registerButton}
              />

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              <ModernButton
                title="Already have an account? Sign In"
                variant="outline"
                onPress={() => navigation.navigate('Login')}
                disabled={loading}
              />
            </ModernCard>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                By creating an account, you agree to our Terms of Service and Privacy Policy
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
  
  keyboardAvoidingView: {
    flex: 1,
  },
  
  scrollContainer: {
    flexGrow: 1,
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
  },
  
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  
  logoContainer: {
    marginBottom: theme.spacing.lg,
  },
  
  logoGradient: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.lg,
  },
  
  title: {
    ...theme.typography.h1,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.md,
    lineHeight: 24,
  },
  
  card: {
    marginBottom: theme.spacing.lg,
  },
  
  registerButton: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border,
  },
  
  dividerText: {
    color: theme.colors.textMuted,
    paddingHorizontal: theme.spacing.md,
    fontSize: 14,
  },
  
  footer: {
    alignItems: 'center',
    paddingTop: theme.spacing.lg,
  },
  
  footerText: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
});

export default RegisterScreen;