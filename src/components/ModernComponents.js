import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme/theme';

export const ModernButton = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium',
  loading = false,
  disabled = false,
  style,
  ...props 
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button, styles[`button_${size}`]];
    
    if (variant === 'primary') {
      return [...baseStyle, styles.primaryButton];
    } else if (variant === 'secondary') {
      return [...baseStyle, styles.secondaryButton];
    } else if (variant === 'outline') {
      return [...baseStyle, styles.outlineButton];
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [styles.buttonText, styles[`buttonText_${size}`]];
    
    if (variant === 'outline') {
      return [...baseStyle, styles.outlineButtonText];
    }
    
    return baseStyle;
  };

  const isDisabled = disabled || loading;

  if (variant === 'primary') {
    return (
      <TouchableOpacity 
        onPress={onPress} 
        disabled={isDisabled}
        style={[...getButtonStyle(), style, isDisabled && styles.disabledButton]}
        {...props}
      >
        <LinearGradient
          colors={isDisabled ? [theme.colors.textMuted, theme.colors.textMuted] : [theme.colors.primary, theme.colors.primaryLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          {loading ? (
            <ActivityIndicator color={theme.colors.text} size="small" />
          ) : (
            <Text style={getTextStyle()}>{title}</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity 
      onPress={onPress} 
      disabled={isDisabled}
      style={[...getButtonStyle(), style, isDisabled && styles.disabledButton]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? theme.colors.primary : theme.colors.text} size="small" />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export const ModernInput = ({ 
  label, 
  error, 
  style, 
  containerStyle,
  icon,
  ...props 
}) => {
  return (
    <View style={[styles.inputContainer, containerStyle]}>
      {label && (
        <Text style={styles.inputLabel}>{label}</Text>
      )}
      <View style={styles.inputWrapper}>
        {icon && (
          <View style={styles.inputIcon}>
            {icon}
          </View>
        )}
        <TextInput
          style={[
            styles.input, 
            icon && styles.inputWithIcon,
            error && styles.inputError,
            style
          ]}
          placeholderTextColor={theme.colors.textMuted}
          {...props}
        />
      </View>
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
    </View>
  );
};

export const ModernCard = ({ children, style, ...props }) => {
  return (
    <View style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  // Button styles
  button: {
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  button_small: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    minHeight: 36,
  },
  button_medium: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    minHeight: 48,
  },
  button_large: {
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xl,
    minHeight: 56,
  },
  
  primaryButton: {
    overflow: 'hidden',
  },
  
  gradientButton: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    minHeight: 48,
  },
  
  secondaryButton: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
  },
  
  disabledButton: {
    opacity: 0.5,
  },
  
  // Button text styles
  buttonText: {
    color: theme.colors.text,
    textAlign: 'center',
  },
  buttonText_small: {
    fontSize: 14,
    fontWeight: '600',
  },
  buttonText_medium: {
    fontSize: 16,
    fontWeight: '600',
  },
  buttonText_large: {
    fontSize: 18,
    fontWeight: '600',
  },
  
  outlineButtonText: {
    color: theme.colors.primary,
  },
  
  // Input styles
  inputContainer: {
    marginBottom: theme.spacing.md,
  },
  
  inputLabel: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  
  inputWrapper: {
    position: 'relative',
  },
  
  input: {
    backgroundColor: theme.colors.input,
    borderWidth: 1,
    borderColor: theme.colors.inputBorder,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    fontSize: 16,
    color: theme.colors.text,
    minHeight: 50,
  },
  
  inputWithIcon: {
    paddingLeft: 48,
  },
  
  inputIcon: {
    position: 'absolute',
    left: theme.spacing.md,
    top: '50%',
    transform: [{ translateY: -12 }],
    zIndex: 1,
  },
  
  inputError: {
    borderColor: theme.colors.error,
  },
  
  errorText: {
    color: theme.colors.error,
    fontSize: 14,
    marginTop: theme.spacing.xs,
  },
  
  // Card styles
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    ...theme.shadows.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
});