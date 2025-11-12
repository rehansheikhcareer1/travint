from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from tours.models import Country, City, Tour, TourImage, TourInventory
from datetime import datetime, timedelta
import random

class Command(BaseCommand):
    help = 'Seed database with travel destinations and tours'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')
        
        # Create admin user if doesn't exist
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@travint.com', 'admin123')
            self.stdout.write(self.style.SUCCESS('Created admin user'))
        
        admin = User.objects.first()
        
        # Countries and cities data
        destinations = {
            'France': ['Paris', 'Nice', 'Lyon', 'Marseille', 'Bordeaux', 'Cannes', 'Toulouse', 'Strasbourg', 'Montpellier', 'Lille'],
            'Italy': ['Rome', 'Venice', 'Florence', 'Milan', 'Naples', 'Pisa', 'Verona', 'Turin', 'Bologna', 'Genoa'],
            'United States': ['New York City', 'Los Angeles', 'Las Vegas', 'Miami', 'San Francisco', 'Chicago', 'Orlando', 'Washington D.C.', 'Honolulu', 'Boston'],
            'Spain': ['Barcelona', 'Madrid', 'Seville', 'Valencia', 'Granada', 'Bilbao', 'Malaga', 'Alicante', 'Ibiza', 'Toledo'],
            'United Kingdom': ['London', 'Edinburgh', 'Manchester', 'Liverpool', 'Birmingham', 'Oxford', 'Cambridge', 'Glasgow', 'Bristol', 'York'],
            'Japan': ['Tokyo', 'Kyoto', 'Osaka', 'Hiroshima', 'Sapporo', 'Fukuoka', 'Nara', 'Nagoya', 'Yokohama', 'Kobe'],
            'Australia': ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast', 'Cairns', 'Canberra', 'Darwin', 'Hobart'],
            'Thailand': ['Bangkok', 'Phuket', 'Chiang Mai', 'Pattaya', 'Krabi', 'Ayutthaya', 'Koh Samui', 'Hua Hin', 'Chiang Rai', 'Surat Thani'],
            'Germany': ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Cologne', 'Dresden', 'Stuttgart', 'Düsseldorf', 'Nuremberg', 'Leipzig'],
            'Switzerland': ['Zurich', 'Geneva', 'Lucerne', 'Interlaken', 'Bern', 'Basel', 'Zermatt', 'Lausanne', 'Lugano', 'Grindelwald'],
            'United Arab Emirates': ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ras Al Khaimah', 'Ajman', 'Fujairah', 'Al Ain', 'Umm Al Quwain', 'Hatta', 'Khor Fakkan'],
            'Turkey': ['Istanbul', 'Ankara', 'Antalya', 'Izmir', 'Cappadocia', 'Bursa', 'Konya', 'Trabzon', 'Fethiye', 'Bodrum'],
            'Singapore': ['Singapore City', 'Marina Bay', 'Orchard Road', 'Sentosa Island', 'Chinatown', 'Little India', 'Clarke Quay', 'Gardens by the Bay', 'Bugis', 'East Coast Park'],
            'Greece': ['Athens', 'Santorini', 'Mykonos', 'Rhodes', 'Crete', 'Thessaloniki', 'Corfu', 'Delphi', 'Nafplio', 'Patras'],
            'Canada': ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa', 'Quebec City', 'Edmonton', 'Halifax', 'Winnipeg', 'Victoria'],
            'Austria': ['Vienna', 'Salzburg', 'Innsbruck', 'Graz', 'Hallstatt', 'Linz', 'Klagenfurt', 'Zell am See', 'Bregenz', 'Eisenstadt'],
            'Indonesia': ['Bali', 'Jakarta', 'Yogyakarta', 'Bandung', 'Surabaya', 'Lombok', 'Medan', 'Makassar', 'Ubud', 'Semarang'],
            'Mexico': ['Cancún', 'Mexico City', 'Guadalajara', 'Tulum', 'Playa del Carmen', 'Los Cabos', 'Puerto Vallarta', 'Mérida', 'Oaxaca', 'Monterrey'],
            'Portugal': ['Lisbon', 'Porto', 'Faro', 'Coimbra', 'Braga', 'Aveiro', 'Sintra', 'Lagos', 'Cascais', 'Evora'],
            'Netherlands': ['Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven', 'Haarlem', 'Maastricht', 'Leiden', 'Delft', 'Groningen'],
            'India': ['Delhi', 'Mumbai', 'Goa', 'Kerala', 'Kashmir', 'Manali', 'Jaipur', 'Udaipur', 'Agra', 'Varanasi', 'Darjeeling', 'Hyderabad', 'Bangalore', 'Chennai', 'Pune', 'Kolkata'],
            'Vietnam': ['Hanoi', 'Ho Chi Minh City', 'Da Nang', 'Hoi An', 'Nha Trang', 'Halong Bay', 'Hue', 'Sapa', 'Dalat', 'Phu Quoc'],
            'New Zealand': ['Auckland', 'Wellington', 'Queenstown', 'Christchurch', 'Rotorua', 'Dunedin', 'Taupo', 'Napier', 'Hamilton', 'Wanaka'],
            'Brazil': ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador', 'Fortaleza', 'Manaus', 'Recife', 'Curitiba', 'Florianópolis', 'Foz do Iguaçu'],
            'Cuba': ['Havana', 'Varadero', 'Trinidad', 'Santiago de Cuba', 'Viñales', 'Cienfuegos', 'Santa Clara', 'Baracoa', 'Camagüey', 'Holguín'],
            'South Africa': ['Cape Town', 'Johannesburg', 'Durban', 'Pretoria', 'Kruger National Park', 'Stellenbosch', 'Port Elizabeth', 'Knysna', 'Hermanus', 'Garden Route'],
        }
        
        continent_map = {
            'France': 'Europe', 'Italy': 'Europe', 'Spain': 'Europe', 'United Kingdom': 'Europe',
            'Germany': 'Europe', 'Switzerland': 'Europe', 'Greece': 'Europe', 'Austria': 'Europe',
            'Portugal': 'Europe', 'Netherlands': 'Europe',
            'United States': 'North America', 'Canada': 'North America', 'Mexico': 'North America', 'Cuba': 'North America',
            'Japan': 'Asia', 'Thailand': 'Asia', 'Singapore': 'Asia', 'United Arab Emirates': 'Asia',
            'Turkey': 'Asia', 'Indonesia': 'Asia', 'India': 'Asia', 'Vietnam': 'Asia',
            'Australia': 'Oceania', 'New Zealand': 'Oceania',
            'Brazil': 'South America',
            'South Africa': 'Africa',
        }
        
        country_codes = {
            'France': 'FR', 'Italy': 'IT', 'United States': 'US', 'Spain': 'ES',
            'United Kingdom': 'GB', 'Japan': 'JP', 'Australia': 'AU', 'Thailand': 'TH',
            'Germany': 'DE', 'Switzerland': 'CH', 'United Arab Emirates': 'AE', 'Turkey': 'TR',
            'Singapore': 'SG', 'Greece': 'GR', 'Canada': 'CA', 'Austria': 'AT',
            'Indonesia': 'ID', 'Mexico': 'MX', 'Portugal': 'PT', 'Netherlands': 'NL',
            'India': 'IN', 'Vietnam': 'VN', 'New Zealand': 'NZ', 'Brazil': 'BR',
            'Cuba': 'CU', 'South Africa': 'ZA',
        }
        
        # Create countries and cities
        for country_name, cities in destinations.items():
            country, created = Country.objects.get_or_create(
                name=country_name,
                defaults={
                    'code': country_codes.get(country_name, 'XX'),
                    'continent': continent_map.get(country_name, 'Unknown'),
                    'is_featured': country_name in ['France', 'Italy', 'Japan', 'United States', 'Thailand', 'United Arab Emirates'],
                }
            )
            
            if created:
                self.stdout.write(f'Created country: {country_name}')
            
            for city_name in cities[:10]:  # Limit to 10 cities per country
                city, created = City.objects.get_or_create(
                    name=city_name,
                    country=country,
                    defaults={
                        'is_popular': city_name in ['Paris', 'Tokyo', 'Dubai', 'Bali', 'New York City', 'London', 'Barcelona', 'Sydney'],
                    }
                )
                
                if created:
                    self.stdout.write(f'  Created city: {city_name}')
        
        # Create sample tours
        tour_templates = [
            {'title': 'Cultural Heritage Tour', 'difficulty': 'easy', 'duration': 5},
            {'title': 'Adventure Expedition', 'difficulty': 'challenging', 'duration': 7},
            {'title': 'Romantic Getaway', 'difficulty': 'easy', 'duration': 4},
            {'title': 'Family Fun Package', 'difficulty': 'easy', 'duration': 6},
            {'title': 'Luxury Experience', 'difficulty': 'moderate', 'duration': 5},
        ]
        
        cities = City.objects.filter(is_popular=True)
        
        for city in cities:
            for template in tour_templates[:2]:  # 2 tours per popular city
                tour_title = f"{city.name} {template['title']}"
                
                if not Tour.objects.filter(title=tour_title).exists():
                    tour = Tour.objects.create(
                        title=tour_title,
                        city=city,
                        short_desc=f"Explore the best of {city.name} with this amazing {template['title'].lower()}",
                        long_desc=f"Experience {city.name} like never before. This carefully curated tour takes you through the most iconic landmarks and hidden gems.",
                        duration_days=template['duration'],
                        duration_nights=template['duration'] - 1,
                        base_price=random.randint(800, 2500),
                        difficulty=template['difficulty'],
                        max_group_size=random.choice([10, 15, 20]),
                        min_age=random.choice([0, 12, 18]),
                        included="Accommodation\\nMeals\\nGuided tours\\nTransportation",
                        excluded="Flights\\nTravel insurance\\nPersonal expenses",
                        is_featured=random.choice([True, False]),
                        created_by=admin
                    )
                    
                    # Add tour images
                    TourImage.objects.create(
                        tour=tour,
                        image_url=f"https://source.unsplash.com/800x600/?{city.name.replace(' ', '-')},travel",
                        alt_text=f"{city.name} view",
                        is_primary=True,
                        order=0
                    )
                    
                    # Add inventory for next 90 days
                    start_date = datetime.now().date()
                    for i in range(0, 90, 7):  # Weekly departures
                        date = start_date + timedelta(days=i)
                        TourInventory.objects.create(
                            tour=tour,
                            date=date,
                            seats_total=tour.max_group_size,
                            seats_booked=random.randint(0, 5),
                            price=tour.base_price,
                            status='available'
                        )
                    
                    self.stdout.write(self.style.SUCCESS(f'Created tour: {tour_title}'))
        
        self.stdout.write(self.style.SUCCESS('Data seeding completed!'))
