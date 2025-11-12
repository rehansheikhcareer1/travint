from rest_framework import serializers
from .models import Country, City, Tour, TourImage, TourInventory, Review

class CountrySerializer(serializers.ModelSerializer):
    class Meta:
        model = Country
        fields = '__all__'

class CitySerializer(serializers.ModelSerializer):
    country_name = serializers.CharField(source='country.name', read_only=True)
    
    class Meta:
        model = City
        fields = '__all__'

class TourImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = TourImage
        fields = ['id', 'image_url', 'alt_text', 'order', 'is_primary']

class TourInventorySerializer(serializers.ModelSerializer):
    seats_available = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = TourInventory
        fields = '__all__'

class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = Review
        fields = ['id', 'username', 'rating', 'title', 'text', 'is_verified', 'created_at']

class TourListSerializer(serializers.ModelSerializer):
    city_name = serializers.CharField(source='city.name', read_only=True)
    country_name = serializers.CharField(source='city.country.name', read_only=True)
    primary_image = serializers.SerializerMethodField()
    avg_rating = serializers.FloatField(read_only=True)
    
    class Meta:
        model = Tour
        fields = ['id', 'title', 'slug', 'city_name', 'country_name', 'short_desc', 
                  'duration_days', 'duration_nights', 'base_price', 'currency', 
                  'difficulty', 'primary_image', 'avg_rating', 'is_featured']
    
    def get_primary_image(self, obj):
        img = obj.images.filter(is_primary=True).first()
        if img:
            return img.image_url
        first_img = obj.images.first()
        return first_img.image_url if first_img else None

class TourDetailSerializer(serializers.ModelSerializer):
    city = CitySerializer(read_only=True)
    images = TourImageSerializer(many=True, read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    avg_rating = serializers.FloatField(read_only=True)
    
    class Meta:
        model = Tour
        fields = '__all__'
