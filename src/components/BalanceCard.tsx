import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useAppData } from '@/contexts/AppContext';

const BalanceCard = () => {
  const { accounts, accountBalances, rangeIncome, rangeExpense, dateRange, cs, t } = useAppData();
  const liquidBalance = accounts.reduce((s, a) => s + (accountBalances[a.id] ?? a.balance), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="gradient-primary rounded-2xl p-6 text-primary-foreground"
    >
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <Wallet className="w-4 h-4 opacity-80" />
          <span className="text-sm font-medium opacity-80">{t('totalBalance')} (Accounts)</span>
        </div>
        <span className="text-[11px] opacity-75">{dateRange.label}</span>
      </div>
      <p className="text-3xl font-bold tracking-tight mb-4">
        {liquidBalance < 0 ? '-' : ''}{cs}{Math.abs(liquidBalance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
      </p>
      <div className="flex gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs opacity-70">{t('income')}</p>
            <p className="text-sm font-semibold">{cs}{rangeIncome.toLocaleString()}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <TrendingDown className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs opacity-70">{t('expense')}</p>
            <p className="text-sm font-semibold">{cs}{rangeExpense.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BalanceCard;
