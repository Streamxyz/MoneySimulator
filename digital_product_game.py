#!/usr/bin/env python3
"""
Digital Product Game - A simulation game where you create and sell digital products
"""

import random
import time
from dataclasses import dataclass, field
from typing import List, Dict, Optional
from enum import Enum


class ProductType(Enum):
    EBOOK = "eBook"
    COURSE = "Online Course"
    SOFTWARE = "Software Tool"
    TEMPLATE = "Template Pack"
    MUSIC = "Music/Audio"
    GRAPHICS = "Graphics Pack"


class Difficulty(Enum):
    EASY = "Easy"
    MEDIUM = "Medium"
    HARD = "Hard"


@dataclass
class Product:
    name: str
    product_type: ProductType
    quality: int  # 1-100
    price: float
    development_cost: float
    niche: str
    description: str
    
    def get_appeal(self) -> float:
        """Calculate product appeal based on quality and type"""
        base_appeal = self.quality * 0.8
        type_multiplier = {
            ProductType.EBOOK: 1.0,
            ProductType.COURSE: 1.2,
            ProductType.SOFTWARE: 1.5,
            ProductType.TEMPLATE: 0.9,
            ProductType.MUSIC: 1.1,
            ProductType.GRAPHICS: 1.0,
        }
        return base_appeal * type_multiplier[self.product_type]


@dataclass
class Player:
    name: str
    money: float = 1000.0
    reputation: int = 0
    products: List[Product] = field(default_factory=list)
    total_sales: int = 0
    total_revenue: float = 0.0
    skill_development: int = 0
    skill_marketing: int = 0
    
    def can_afford(self, cost: float) -> bool:
        return self.money >= cost
    
    def spend(self, amount: float) -> bool:
        if self.can_afford(amount):
            self.money -= amount
            return True
        return False
    
    def earn(self, amount: float):
        self.money += amount
        self.total_revenue += amount


class DigitalProductGame:
    NICHES = [
        "Business", "Health & Fitness", "Technology", "Art & Design",
        "Education", "Entertainment", "Lifestyle", "Finance",
        "Gaming", "Photography", "Music Production", "Writing"
    ]
    
    PRODUCT_NAMES = {
        ProductType.EBOOK: ["Guide", "Handbook", "Manual", "Blueprint", "Playbook"],
        ProductType.COURSE: ["Masterclass", "Bootcamp", "Workshop", "Academy", "Training"],
        ProductType.SOFTWARE: ["Tool", "App", "Suite", "Platform", "System"],
        ProductType.TEMPLATE: ["Collection", "Bundle", "Kit", "Set", "Pack"],
        ProductType.MUSIC: ["Album", "Soundtrack", "Beats Collection", "Audio Pack", "Samples"],
        ProductType.GRAPHICS: ["Asset Pack", "Icon Set", "Design Kit", "Vector Bundle", "UI Kit"],
    }
    
    def __init__(self):
        self.player: Optional[Player] = None
        self.market_demand: Dict[str, float] = {}
        self.competitors: int = 5
        self.week: int = 1
        self.game_over: bool = False
        
    def initialize_market(self):
        """Initialize random market demand for each niche"""
        for niche in self.NICHES:
            self.market_demand[niche] = random.uniform(0.5, 1.5)
    
    def display_welcome(self):
        print("=" * 60)
        print("🎮 DIGITAL PRODUCT TYCOON 🎮")
        print("=" * 60)
        print("\nBuild your digital empire by creating and selling products!")
        print("Start with $1000 and grow your business through smart decisions.\n")
        
    def get_player_name(self) -> str:
        while True:
            name = input("Enter your name: ").strip()
            if name:
                return name
            print("Please enter a valid name.")
    
    def create_player(self):
        name = self.get_player_name()
        self.player = Player(name=name)
        print(f"\nWelcome, {name}! Let's start your digital product journey!\n")
    
    def display_status(self):
        print("\n" + "=" * 60)
        print(f"📊 WEEK {self.week} - {self.player.name}'s Status")
        print("=" * 60)
        print(f"💰 Money: ${self.player.money:.2f}")
        print(f"⭐ Reputation: {self.player.reputation}")
        print(f"📦 Products Created: {len(self.player.products)}")
        print(f"💵 Total Revenue: ${self.player.total_revenue:.2f}")
        print(f"🛒 Total Sales: {self.player.total_sales}")
        print(f"📚 Development Skill: {self.player.skill_development}")
        print(f"📢 Marketing Skill: {self.player.skill_marketing}")
        print("=" * 60)
    
    def display_main_menu(self) -> str:
        print("\n🎯 What would you like to do?")
        print("1. Create a new product")
        print("2. Market your products")
        print("3. View your product catalog")
        print("4. Check market trends")
        print("5. Improve skills")
        print("6. End week")
        print("7. Quit game")
        
        return input("\nEnter choice (1-7): ").strip()
    
    def get_product_type(self) -> ProductType:
        print("\nSelect product type:")
        for i, ptype in enumerate(ProductType, 1):
            print(f"{i}. {ptype.value}")
        
        while True:
            try:
                choice = int(input("Enter choice (1-6): "))
                if 1 <= choice <= 6:
                    return list(ProductType)[choice - 1]
                print("Invalid choice. Please select 1-6.")
            except ValueError:
                print("Please enter a number.")
    
    def get_difficulty(self) -> Difficulty:
        print("\nSelect development difficulty:")
        print("1. Easy (Lower cost, lower quality potential)")
        print("2. Medium (Balanced)")
        print("3. Hard (Higher cost, higher quality potential)")
        
        while True:
            try:
                choice = int(input("Enter choice (1-3): "))
                if 1 <= choice <= 3:
                    return list(Difficulty)[choice - 1]
                print("Invalid choice. Please select 1-3.")
            except ValueError:
                print("Please enter a number.")
    
    def create_product(self):
        if len(self.player.products) >= 5:
            print("\n❌ You can only have 5 products at a time! Sell or retire some first.")
            return
        
        print("\n🛠️ CREATE NEW PRODUCT")
        print("-" * 40)
        
        product_type = self.get_product_type()
        niche = random.choice(self.NICHES)
        difficulty = self.get_difficulty()
        
        # Calculate costs and quality based on difficulty
        cost_multipliers = {Difficulty.EASY: 0.5, Difficulty.MEDIUM: 1.0, Difficulty.HARD: 1.5}
        quality_ranges = {Difficulty.EASY: (30, 70), Difficulty.MEDIUM: (50, 90), Difficulty.HARD: (70, 100)}
        
        base_cost = {
            ProductType.EBOOK: 200,
            ProductType.COURSE: 500,
            ProductType.SOFTWARE: 800,
            ProductType.TEMPLATE: 150,
            ProductType.MUSIC: 300,
            ProductType.GRAPHICS: 250,
        }
        
        development_cost = base_cost[product_type] * cost_multipliers[difficulty]
        quality = random.randint(*quality_ranges[difficulty])
        
        # Add skill bonuses
        quality += self.player.skill_development * 2
        quality = min(100, quality)
        
        # Generate product name
        name_template = random.choice(self.PRODUCT_NAMES[product_type])
        product_name = f"{niche} {name_template}"
        
        # Calculate optimal price
        base_price = development_cost * random.uniform(2.0, 4.0)
        price = round(base_price / 10) * 10  # Round to nearest 10
        
        print(f"\n📋 Product Details:")
        print(f"   Name: {product_name}")
        print(f"   Type: {product_type.value}")
        print(f"   Niche: {niche}")
        print(f"   Quality: {quality}/100")
        print(f"   Development Cost: ${development_cost:.2f}")
        print(f"   Suggested Price: ${price:.2f}")
        
        confirm = input("\nProceed with development? (y/n): ").strip().lower()
        if confirm != 'y':
            print("Development cancelled.")
            return
        
        if not self.player.spend(development_cost):
            print("\n❌ Not enough money to develop this product!")
            return
        
        product = Product(
            name=product_name,
            product_type=product_type,
            quality=quality,
            price=price,
            development_cost=development_cost,
            niche=niche,
            description=f"A high-quality {product_type.value.lower()} about {niche.lower()}."
        )
        
        self.player.products.append(product)
        self.player.skill_development += 1
        
        print(f"\n✅ Product '{product_name}' created successfully!")
        print(f"   You've gained +1 Development Skill")
    
    def market_products(self):
        if not self.player.products:
            print("\n❌ You need to create products before marketing them!")
            return
        
        print("\n📢 MARKETING CAMPAIGN")
        print("-" * 40)
        
        marketing_cost = 100
        print(f"Marketing campaign cost: ${marketing_cost}")
        
        if not self.player.can_afford(marketing_cost):
            print("\n❌ Not enough money for marketing!")
            return
        
        confirm = input("Launch marketing campaign? (y/n): ").strip().lower()
        if confirm != 'y':
            return
        
        self.player.spend(marketing_cost)
        
        # Calculate sales for all products
        total_sales = 0
        total_revenue = 0
        
        for product in self.player.products:
            appeal = product.get_appeal()
            demand = self.market_demand.get(product.niche, 1.0)
            marketing_bonus = 1 + (self.player.skill_marketing * 0.1)
            
            # Base sales chance
            sales_chance = (appeal / 100) * demand * marketing_bonus
            sales = int(random.gauss(sales_chance * 10, 2))
            sales = max(0, min(20, sales))  # Cap between 0-20
            
            if sales > 0:
                revenue = sales * product.price
                total_sales += sales
                total_revenue += revenue
                
                print(f"   📈 {product.name}: Sold {sales} units @ ${product.price:.2f} = ${revenue:.2f}")
        
        self.player.total_sales += total_sales
        self.player.earn(total_revenue)
        
        if total_sales > 0:
            reputation_gain = min(10, total_sales // 2)
            self.player.reputation += reputation_gain
            self.player.skill_marketing += 1
            print(f"\n✅ Marketing complete!")
            print(f"   Total Sales: {total_sales} units")
            print(f"   Total Revenue: ${total_revenue:.2f}")
            print(f"   Reputation +{reputation_gain}")
            print(f"   Marketing Skill +1")
        else:
            print("\n😞 No sales this week. Keep improving your products!")
    
    def view_catalog(self):
        if not self.player.products:
            print("\n📭 You haven't created any products yet!")
            return
        
        print("\n📦 YOUR PRODUCT CATALOG")
        print("-" * 60)
        print(f"{'Name':<30} {'Type':<15} {'Quality':<10} {'Price':<10}")
        print("-" * 60)
        
        for product in self.player.products:
            print(f"{product.name:<30} {product.product_type.value:<15} {product.quality:<10} ${product.price:<10.2f}")
        
        print("-" * 60)
        print(f"Total Products: {len(self.player.products)}")
    
    def check_market_trends(self):
        print("\n📈 MARKET TRENDS")
        print("-" * 40)
        
        sorted_niches = sorted(self.market_demand.items(), key=lambda x: x[1], reverse=True)
        
        print(f"{'Niche':<25} {'Demand':<10} {'Status'}")
        print("-" * 40)
        
        for niche, demand in sorted_niches:
            if demand > 1.3:
                status = "🔥 HOT"
            elif demand > 1.0:
                status = "📈 Good"
            elif demand > 0.7:
                status = "😐 Average"
            else:
                status = "📉 Low"
            
            print(f"{niche:<25} {demand:<10.2f} {status}")
        
        print("\n💡 Tip: Create products in high-demand niches for better sales!")
    
    def improve_skills(self):
        print("\n📚 SKILL DEVELOPMENT")
        print("-" * 40)
        print(f"Current Skills:")
        print(f"   Development: {self.player.skill_development}")
        print(f"   Marketing: {self.player.skill_marketing}")
        print(f"\nAvailable Courses:")
        print(f"   1. Development Course ($300) - +1 Development Skill")
        print(f"   2. Marketing Course ($300) - +1 Marketing Skill")
        
        choice = input("\nChoose course (1-2) or 'q' to cancel: ").strip().lower()
        
        if choice == 'q':
            return
        
        cost = 300
        
        if choice == '1':
            if not self.player.can_afford(cost):
                print("\n❌ Not enough money!")
                return
            self.player.spend(cost)
            self.player.skill_development += 1
            print("\n✅ Development skill increased!")
        elif choice == '2':
            if not self.player.can_afford(cost):
                print("\n❌ Not enough money!")
                return
            self.player.spend(cost)
            self.player.skill_marketing += 1
            print("\n✅ Marketing skill increased!")
        else:
            print("Invalid choice.")
    
    def end_week(self):
        print(f"\n⏰ Ending Week {self.week}...")
        time.sleep(1)
        
        # Update market demand
        for niche in self.NICHES:
            change = random.uniform(-0.2, 0.2)
            self.market_demand[niche] = max(0.5, min(1.5, self.market_demand[niche] + change))
        
        # Random events
        event_roll = random.random()
        if event_roll < 0.1:
            bonus = random.uniform(50, 200)
            self.player.earn(bonus)
            print(f"\n🎁 BONUS EVENT: You received a surprise grant of ${bonus:.2f}!")
        elif event_roll > 0.9:
            loss = random.uniform(50, 150)
            self.player.spend(loss)
            print(f"\n⚠️ UNEXPECTED EXPENSE: Had to pay ${loss:.2f} for software subscriptions!")
        
        self.week += 1
        
        # Check game over conditions
        if self.player.money < 0:
            self.game_over = True
            print("\n💸 GAME OVER - You've run out of money!")
        elif self.week > 52:
            self.game_over = True
            print("\n🎉 CONGRATULATIONS! You've completed 52 weeks!")
        elif self.player.reputation >= 100:
            self.game_over = True
            print("\n🌟 CONGRATULATIONS! You've become a digital product legend!")
        
        if self.game_over:
            self.show_final_stats()
    
    def show_final_stats(self):
        print("\n" + "=" * 60)
        print("🏆 FINAL STATISTICS 🏆")
        print("=" * 60)
        print(f"Player: {self.player.name}")
        print(f"Weeks Played: {self.week - 1}")
        print(f"Final Money: ${self.player.money:.2f}")
        print(f"Total Revenue: ${self.player.total_revenue:.2f}")
        print(f"Total Sales: {self.player.total_sales}")
        print(f"Products Created: {len(self.player.products)}")
        print(f"Final Reputation: {self.player.reputation}")
        print(f"Development Skill: {self.player.skill_development}")
        print(f"Marketing Skill: {self.player.skill_marketing}")
        print("=" * 60)
        
        # Calculate score
        score = (
            self.player.total_revenue * 0.1 +
            self.player.reputation * 10 +
            self.player.total_sales * 5 +
            len(self.player.products) * 50
        )
        print(f"\n🎯 FINAL SCORE: {score:.0f}")
        
        if score > 5000:
            print("👑 RANK: Digital Tycoon Legend!")
        elif score > 3000:
            print("⭐ RANK: Successful Entrepreneur!")
        elif score > 1500:
            print("💼 RANK: Growing Business Owner!")
        else:
            print("🌱 RANK: Beginner - Keep Learning!")
        
        print("=" * 60)
    
    def play(self):
        self.display_welcome()
        self.create_player()
        self.initialize_market()
        
        while not self.game_over:
            self.display_status()
            choice = self.display_main_menu()
            
            if choice == '1':
                self.create_product()
            elif choice == '2':
                self.market_products()
            elif choice == '3':
                self.view_catalog()
            elif choice == '4':
                self.check_market_trends()
            elif choice == '5':
                self.improve_skills()
            elif choice == '6':
                self.end_week()
            elif choice == '7':
                print("\nThanks for playing! Come back soon!")
                break
            else:
                print("\n❌ Invalid choice. Please select 1-7.")
            
            time.sleep(0.5)


if __name__ == "__main__":
    try:
        game = DigitalProductGame()
        game.play()
    except KeyboardInterrupt:
        print("\n\nGame interrupted. Thanks for playing!")
    except Exception as e:
        print(f"\n❌ An error occurred: {e}")
