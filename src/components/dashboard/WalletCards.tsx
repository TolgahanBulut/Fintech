import { memo, useMemo } from 'react'
import { useWalletCards } from '@/hooks/useFinancial'
import { SkeletonShimmer } from '@/components/ui/Skeleton'

// Helper functions outside component 
const getNetworkIcon = (network: string): string => {
  const networkLower = network.toLowerCase()
  if (networkLower === 'visa') return '/assets/images/visa-icon.png'
  if (networkLower === 'mastercard' || networkLower === 'master') {
    return '/assets/images/mastercard-icon.png'
  }
  return '/assets/images/visa-icon.png'
}

const parseBankName = (bankFullName: string) => {
  const parts = bankFullName.split('|').map(s => s.trim())
  return {
    mainName: parts[0] || '',
    subName: parts[1] || ''
  }
}

// Memoized Card Component
const WalletCard = memo(({ 
  card, 
  index 
}: { 
  card: any
  index: number 
}) => {
  const isDark = index === 0
  
  // Memoize calculations
  const bankInfo = useMemo(() => parseBankName(card.bank), [card.bank])
  const cardNumber = useMemo(
    () => isDark ? card.cardNumber : card.cardNumber.replace(/\s/g, ''),
    [isDark, card.cardNumber]
  )
  const networkIcon = useMemo(() => getNetworkIcon(card.network), [card.network])
  const expiryDate = useMemo(
    () => `${String(card.expiryMonth).padStart(2, '0')}/${String(card.expiryYear).slice(-2)}`,
    [card.expiryMonth, card.expiryYear]
  )

  return (
    <div
      className="overflow-hidden rounded-2xl p-6 text-white"
      style={{
        background: isDark
          ? 'linear-gradient(104.3deg, #4A4A49 2.66%, #20201F 90.57%)'
          : 'linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, rgba(235, 235, 235, 0.9) 100%)',
        backdropFilter: isDark ? 'none' : 'blur(10px)',
        border: isDark ? 'none' : '0.5px solid rgba(255, 255, 255, 0.4)',
        boxShadow: isDark ? 'none' : '0 4px 20px rgba(0, 0, 0, 0.08)',
        minHeight: isDark ? '200px' : '180px',
        width: isDark ? '100%' : '90%',
        height: isDark ? 'auto' : '90%',
        marginLeft: isDark ? '0' : 'auto',
        marginRight: isDark ? '0' : 'auto',
        position: isDark ? 'static' : 'relative',
        bottom: isDark ? '0' : '4rem',
        marginBottom: isDark ? '0' : '-6rem',
      }}
    >
      {/* Bank Name */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span
            style={{
              fontFamily: 'Kumbh Sans',
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '0%',
              color: '#FFFFFF',
            }}
          >
            {bankInfo.mainName}
          </span>
          
          {bankInfo.subName && (
            <span
              style={{
                fontWeight: 500,
                fontSize: '12px',
                color: isDark ? '#626260' : '#F5F5F5',
              }}
            >
              |
            </span>
          )}
          
          {bankInfo.subName && (
            <span
              style={{
                fontWeight: 500,
                fontSize: '12px',
                lineHeight: '100%',
                letterSpacing: '0%',
                color: isDark ? '#626260' : '#F5F5F5',
              }}
            >
              {bankInfo.subName}
            </span>
          )}
        </div>
      </div>

      {/* Chip & WiFi Icons */}
      <div className={`${isDark ? 'mt-6' : 'mt-4'} flex items-center justify-between`}>
        <img
          src="/assets/images/chip-icon.png"
          alt="Chip"
          className="object-contain"
          loading="lazy"
          style={{
            width: isDark ? '37.92px' : '30px',
            height: isDark ? '30px' : '24px',
          }}
        />
        <img
          src="/assets/images/wifi-icon.png"
          alt="Contactless"
          className="object-contain"
          loading="lazy"
          style={{
            width: '33px',
            height: '34px',
          }}
        />
      </div>

      {/* Card Number */}
      <p
        className="mt-6"
        style={{
          fontWeight: 700,
          fontSize: isDark ? '17px' : '16px',
          lineHeight: '100%',
          letterSpacing: '0.15em',
          color: isDark ? '#FFFFFF' : '#1B212D',
        }}
      >
        {cardNumber}
      </p>

      {/* Footer - Expiry & Network */}
      <div className="mt-4 flex items-end justify-between">
        <p
          style={{
            fontWeight: 500,
            fontSize: '12px',
            lineHeight: '100%',
            letterSpacing: '2%',
            color: '#929EAE',
          }}
        >
          {expiryDate}
        </p>
        <img
          src={networkIcon}
          alt={card.network}
          className="object-contain"
          loading="lazy"
          style={{
            width: isDark ? '47px' : '32px',
            height: isDark ? '36px' : '21px',
          }}
        />
      </div>

      
      {!isDark && (
        <div
          className="pointer-events-none absolute right-4 top-4 h-32 w-32 rounded-full opacity-60 blur-3xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 182, 193, 0.8), rgba(255, 218, 121, 0.8))',
          }}
        />
      )}
    </div>
  )
})

WalletCard.displayName = 'WalletCard'

export function WalletCards() {
  const { data, isPending, isError } = useWalletCards()

  if (isPending || isError || !data) {
    return (
      <div className="rounded-xl bg-white p-4 sm:p-6 sm:pt-0">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Wallet</h2>
          <SkeletonShimmer className="h-4 w-16" />
        </div>
        <div className="mt-4 space-y-3">
          <SkeletonShimmer className="h-48 w-full rounded-xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl bg-white p-4 sm:p-6 sm:pt-0">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Wallet</h2>
        <button 
          className="text-sm font-medium text-gray-400 hover:text-gray-600"
          aria-label="More options"
        >
          ⋯
        </button>
      </div>

      <div className="relative mt-4">
        {data.map((card, index) => (
          <WalletCard key={card.id} card={card} index={index} />
        ))}
      </div>
    </div>
  )
}