import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { TransactionType } from '@/types/transaction';
import { router } from 'expo-router';

interface TransactionItemProps {
  transaction: any;
  onPress?: () => void;
}

export function TransactionItem({
  transaction,
  onPress,
}: TransactionItemProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const textColor = isDark ? colors.dark.text : colors.light.text;
  const secondaryTextColor = isDark
    ? colors.dark.textSecondary
    : colors.light.textSecondary;

  const isIncoming = transaction.type === 'incoming';
  const iconColor = isIncoming ? colors.success : colors.error;
  const amountPrefix = !isIncoming ? '+' : '-';
  const amountColor = !isIncoming ? colors.success : colors.error;

  // Format date
  const date = new Date(transaction?.created * 1000);
  const formattedTime = date.toLocaleTimeString('en-GB', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push(`/receipt/${transaction.payment_intent}`)}
      activeOpacity={0.7}
    >
      <View
        style={[styles.iconContainer, { backgroundColor: `${iconColor}20` }]}
      >
        {isIncoming ? (
          <ArrowDownLeft size={20} color={iconColor} />
        ) : (
          <ArrowDownLeft size={20} color={colors.success} />
        )}
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: textColor }]} numberOfLines={1}>
          {transaction.id}
        </Text>
        <Text
          style={[styles.description, { color: secondaryTextColor }]}
          numberOfLines={1}
        >
          {transaction.description}
        </Text>
      </View>

      <View style={styles.amountContainer}>
        <Text style={[styles.amount, { color: amountColor }]}>
          {amountPrefix}£{(transaction.amount / 100).toFixed(2)}
        </Text>
        <Text style={[styles.time, { color: secondaryTextColor }]}>
          {formattedTime}- {date.toLocaleDateString('en-GB')}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
  description: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    marginBottom: 2,
  },
  time: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
  },
});
