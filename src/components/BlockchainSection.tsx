import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BlockOutlined, WalletOutlined } from '@ant-design/icons';
import { ethers } from 'ethers';

// 扩展window对象以包含ethereum
declare global {
  interface Window {
    ethereum?: any;
  }
}

const BlockchainSection: React.FC = () => {
  const { t } = useTranslation();
  const [account, setAccount] = useState<string>(() => {
    return localStorage.getItem('walletAccount') || '';
  });
  const [balance, setBalance] = useState<string>(() => {
    return localStorage.getItem('walletBalance') || '';
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const connectWallet = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('开始连接钱包...');
      console.log('当前localStorage状态:', {
        account: localStorage.getItem('walletAccount'),
        balance: localStorage.getItem('walletBalance')
      });
      
      // 检查MetaMask是否安装
      if (typeof window.ethereum === 'undefined') {
        const errorMsg = t('install_metamask');
        console.error(errorMsg);
        setError(errorMsg);
        return;
      }

      console.log('直接请求账户连接...');

      // 直接请求账户连接（这会触发MetaMask弹窗）
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      console.log('账户请求结果:', accounts);

      if (accounts.length === 0) {
        const errorMsg = '连接失败，请确认在MetaMask弹窗中点击了"连接"';
        console.error(errorMsg);
        setError(errorMsg);
        return;
      }

      const address = accounts[0];
      setAccount(address);
      localStorage.setItem('walletAccount', address);
      console.log('账户已连接:', address);

      // 获取余额
      console.log('开始获取余额...');
      const provider = new ethers.BrowserProvider(window.ethereum);
      const balance = await provider.getBalance(address);
      const formattedBalance = ethers.formatEther(balance);
      setBalance(formattedBalance);
      localStorage.setItem('walletBalance', formattedBalance);
      console.log('余额获取成功:', formattedBalance);

    } catch (error: any) {
      console.error('连接钱包失败:', error);
      
      let errorMsg = '连接钱包失败，请重试';
      
      // 处理特定的MetaMask错误代码
      if (error.code === 4001) {
        errorMsg = '您拒绝了钱包连接请求。请点击MetaMask弹窗中的"连接"按钮';
      } else if (error.code === -32002) {
        errorMsg = '钱包连接请求已发送，请检查MetaMask弹窗';
      } else if (error.message?.includes('User rejected')) {
        errorMsg = '您取消了钱包连接';
      }
      
      setError(errorMsg);
      console.error('详细错误信息:', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const shortenAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  // 添加断开连接功能
  const disconnectWallet = async () => {
    try {
      console.log('断开钱包连接...');
      setAccount('');
      setBalance('');
      localStorage.removeItem('walletAccount');
      localStorage.removeItem('walletBalance');
      setError('');
      
      // 尝试清除MetaMask的连接状态
      if (typeof window.ethereum !== 'undefined') {
        await window.ethereum.request({
          method: 'wallet_revokePermissions',
          params: [{ eth_accounts: {} }]
        });
        console.log('MetaMask连接权限已撤销');
      }
      
      console.log('断开连接完成');
    } catch (error) {
      console.log('清除MetaMask权限失败，但这不影响功能:', error);
    }
  };

  return (
    <div className="mt-6 text-center py-12">
      <div className="rounded-2xl p-8 max-w-2xl mx-auto">
        <BlockOutlined className="text-4xl text-teal-600 mb-4" />
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">
          {t('blockchain')}
        </h3>
        
        {/* 错误提示 */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {/* 钱包连接区域 */}
        <div className="mb-8">
          {!account ? (
            <button
              onClick={connectWallet}
              disabled={loading}
              className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 flex items-center justify-center mx-auto disabled:opacity-50"
            >
              <WalletOutlined className="mr-2" />
              {loading ? t('connecting') : t('connect_wallet')}
            </button>
          ) : (
            <div className="bg-white rounded-lg p-6 ">
              <div className="flex justify-between items-start mb-4">
                <div className="text-teal-600 font-semibold">
                  {t('wallet_connected')}
                </div>
                <button
                  onClick={disconnectWallet}
                  className="text-red-500 text-sm hover:text-red-700"
                >
                  {t('disconnect')}
                </button>
              </div>
              <div className="text-sm text-gray-600 mb-3">
                <span className="hidden sm:inline">{t('address')}: {account}</span>
                <span className="sm:hidden">{t('address')}: {shortenAddress(account)}</span>
              </div>
              <div className="text-lg font-bold text-teal-600">
                {t('balance')}: {parseFloat(balance).toFixed(4)} ETH
              </div>
            </div>
          )}
        </div>

       
      </div>
    </div>
  );
};

export default BlockchainSection;