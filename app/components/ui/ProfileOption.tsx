import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { Divider } from './Divider';

interface ProfileOptionProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onPress: () => void;
  isLast?: boolean;
}

export function ProfileOption({ 
  icon, 
  title, 
  subtitle, 
  onPress,
  isLast = false
}: ProfileOptionProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const textColor = isDark ? colors.dark.text : colors.light.text;
  const secondaryTextColor = isDark ? colors.dark.textSecondary : colors.light.textSecondary;

  return (
    <>
      <TouchableOpacity
        style={styles.container}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View style={styles.iconContainer}>
          {icon}
        </View>
        
        <View style={styles.content}>
          <Text style={[styles.title, { color: textColor }]}>
            {title}
          </Text>
          <Text style={[styles.subtitle, { color: secondaryTextColor }]}>
            {subtitle}
          </Text>
        </View>
        
        <ChevronRight size={20} color={secondaryTextColor} />
      </TouchableOpacity>
      
      {!isLast && (
        <Divider style={styles.divider} />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 102, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  content: {
    flex: 1,
  },
  title: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    marginBottom: 2,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
  },
  divider: {
    marginVertical: spacing.xs,
  },
});