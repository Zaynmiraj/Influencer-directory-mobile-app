import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  StyleSheet, 
  StyleProp, 
  ViewStyle, 
  TextStyle,
  TouchableOpacity,
  useColorScheme
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';

interface InputProps extends React.ComponentProps<typeof TextInput> {
  label?: string;
  error?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  secureTextEntry?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  labelStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
}

export function Input({
  label,
  error,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  startAdornment,
  endAdornment,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  ...rest
}: InputProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  
  const textColor = isDark ? colors.dark.text : colors.light.text;
  const secondaryTextColor = isDark ? colors.dark.textSecondary : colors.light.textSecondary;
  const borderColor = isDark ? colors.dark.border : colors.light.border;
  const backgroundColor = isDark ? colors.dark.card : colors.light.card;
  
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };
  
  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[
          styles.label, 
          { color: error ? colors.error : secondaryTextColor },
          labelStyle
        ]}>
          {label}
        </Text>
      )}
      
      <View style={[
        styles.inputContainer,
        { 
          borderColor: error 
            ? colors.error 
            : isFocused 
              ? colors.primary 
              : borderColor,
          backgroundColor,
        },
      ]}>
        {startAdornment && (
          <View style={styles.adornment}>
            {startAdornment}
          </View>
        )}
        
        <TextInput
          style={[
            styles.input,
            { color: textColor },
            inputStyle,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={secondaryTextColor}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...rest}
        />
        
        {secureTextEntry && (
          <TouchableOpacity
            style={styles.adornment}
            onPress={togglePasswordVisibility}
          >
            {isPasswordVisible ? (
              <EyeOff size={20} color={secondaryTextColor} />
            ) : (
              <Eye size={20} color={secondaryTextColor} />
            )}
          </TouchableOpacity>
        )}
        
        {endAdornment && !secureTextEntry && (
          <View style={styles.adornment}>
            {endAdornment}
          </View>
        )}
      </View>
      
      {error && (
        <Text style={[styles.error, { color: colors.error }, errorStyle]}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
  },
  label: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    marginBottom: spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    height: 48,
  },
  input: {
    flex: 1,
    height: '100%',
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    paddingHorizontal: spacing.sm,
  },
  adornment: {
    paddingHorizontal: spacing.sm,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    marginTop: spacing.xs,
  },
});