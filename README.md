# TuneSphere

Discover and Support Music, Dynamically.

TuneSphere is a community-driven music streaming platform built on Base that leverages dynamic pricing and social interaction to enhance music discovery and engagement.

## Features

### 🎵 Dynamic Fan Subscriptions
- Flexible subscription tiers with varying benefits
- Artists can adjust pricing dynamically
- Exclusive content access for subscribers

### 💰 Pay-Per-Listen / Tip Jar
- Direct tipping mechanism for fans
- Pay small amounts to access premium tracks
- Immediate support for favorite artists

### 🌟 Community Curation Rewards
- Users earn rewards for discovering trending artists
- Community-driven music discovery
- Influence-based reward system

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Base (Optimism) Network
- **Social**: Farcaster Frames
- **Deployment**: Vercel

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tunesphere
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Add your environment variables:
   ```env
   NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
   NEXT_PUBLIC_FARCASTER_HUB_URL=https://api.farcaster.xyz
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## Project Structure

```
tunesphere/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── artists/       # Artist endpoints
│   │   ├── tracks/        # Track endpoints
│   │   ├── transactions/  # Transaction endpoints
│   │   └── users/         # User endpoints
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── views/            # Page view components
│   ├── AppShell.tsx      # Main app layout
│   ├── TrackCard.tsx     # Track display component
│   ├── ProfileCard.tsx   # User/artist profile component
│   ├── TipButton.tsx     # Tipping functionality
│   ├── CurationButton.tsx # Upvote/downvote component
│   └── TierSelector.tsx  # Subscription tier selector
├── lib/                  # Utility libraries
│   ├── farcaster.ts      # Farcaster integration
│   ├── blockchain.ts     # Base blockchain utilities
│   └── utils.ts          # General utilities
├── types/                # TypeScript type definitions
└── utils/                # Additional utilities
```

## API Documentation

### Tracks API
- `GET /api/tracks` - Get all tracks with optional filtering
- `POST /api/tracks` - Create a new track

### Artists API
- `GET /api/artists` - Get all artists or specific artist by FID
- `POST /api/artists` - Create a new artist profile

### Transactions API
- `GET /api/transactions` - Get transaction history
- `POST /api/transactions` - Create a new transaction (tip/subscription)

### Users API
- `GET /api/users` - Get user profiles
- `POST /api/users` - Create a new user
- `PUT /api/users` - Update user information

## Business Model

### Micro-transactions
- **Dynamic Pricing**: Artists set their own prices
- **Direct Support**: Fans tip artists directly
- **Subscription Tiers**: Flexible monetization options
- **Community Rewards**: Incentivize discovery and curation

### Revenue Streams
1. **Transaction Fees**: Small percentage on all transactions
2. **Premium Features**: Enhanced discovery and analytics
3. **Artist Tools**: Advanced monetization and fan management
4. **Enterprise**: White-label solutions for labels

## Design System

### Colors
- **Background**: `hsl(230 45% 12%)`
- **Accent**: `hsl(300 100% 50%)`
- **Primary**: `hsl(240 75% 55%)`
- **Surface**: `hsl(230 45% 16%)`
- **Text Primary**: `hsl(0 0% 90%)`
- **Text Secondary**: `hsl(0 0% 70%)`

### Typography
- **Display**: 4xl font-bold
- **Heading**: 2xl font-semibold
- **Body**: base font-normal
- **Caption**: sm font-light

### Spacing
- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 24px
- **xxl**: 32px

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built for the Base ecosystem
- Inspired by Farcaster's social music discovery
- Designed for web3 music enthusiasts</content>
</xai:function_call"> 

