import { motion } from 'framer-motion';
import { useAppData } from '@/contexts/AppContext';
import FinanceIcon from '@/components/FinanceIcon';

const AccountCards = () => {
  const { accounts, accountBalances, cs } = useAppData();

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
      {accounts.map((acc, i) => {
        const bal = accountBalances[acc.id] ?? acc.balance;
        return (
          <motion.div
          key={acc.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          className="min-w-[160px] glass-card rounded-xl p-4 flex-shrink-0"
        >
          <div className="flex items-center gap-2 mb-2">
            <FinanceIcon icon={acc.icon} className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground truncate">{acc.name}</span>
          </div>
          <p className={`text-lg font-bold ${bal < 0 ? 'text-expense' : 'text-foreground'}`}>
            {bal < 0 ? '-' : ''}{cs}{Math.abs(bal).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </motion.div>
        );
      })}
    </div>
  );
};

export default AccountCards;
