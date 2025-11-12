from django.contrib import admin
from .models import Country, City, Tour, TourImage, TourInventory, Review

@admin.register(Country)
class CountryAdmin(admin.ModelAdmin):
    list_display = ['name', 'code', 'continent', 'is_featured', 'created_at']
    list_filter = ['continent', 'is_featured']
    search_fields = ['name', 'code']
    list_editable = ['is_featured']

@admin.register(City)
class CityAdmin(admin.ModelAdmin):
    list_display = ['name', 'country', 'is_popular', 'created_at']
    list_filter = ['country', 'is_popular']
    search_fields = ['name', 'country__name']
    list_editable = ['is_popular']
    prepopulated_fields = {'slug': ('name',)}

class TourImageInline(admin.TabularInline):
    model = TourImage
    extra = 1
    fields = ['image_url', 'alt_text', 'order', 'is_primary']

class TourInventoryInline(admin.TabularInline):
    model = TourInventory
    extra = 0
    fields = ['date', 'seats_total', 'seats_booked', 'price', 'status']
    readonly_fields = ['seats_booked']

@admin.register(Tour)
class TourAdmin(admin.ModelAdmin):
    list_display = ['title', 'city', 'duration_days', 'base_price', 'is_featured', 'is_published', 'created_at']
    list_filter = ['city__country', 'difficulty', 'is_featured', 'is_published']
    search_fields = ['title', 'city__name', 'short_desc']
    list_editable = ['is_featured', 'is_published']
    prepopulated_fields = {'slug': ('title',)}
    inlines = [TourImageInline, TourInventoryInline]
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'slug', 'city', 'short_desc', 'long_desc')
        }),
        ('Duration & Pricing', {
            'fields': ('duration_days', 'duration_nights', 'base_price', 'currency')
        }),
        ('Details', {
            'fields': ('difficulty', 'max_group_size', 'min_age', 'included', 'excluded', 'itinerary')
        }),
        ('Status', {
            'fields': ('is_featured', 'is_published', 'created_by')
        }),
    )

@admin.register(TourImage)
class TourImageAdmin(admin.ModelAdmin):
    list_display = ['tour', 'alt_text', 'order', 'is_primary', 'uploaded_at']
    list_filter = ['is_primary', 'tour']
    search_fields = ['tour__title', 'alt_text']

@admin.register(TourInventory)
class TourInventoryAdmin(admin.ModelAdmin):
    list_display = ['tour', 'date', 'seats_total', 'seats_booked', 'seats_available', 'price', 'status']
    list_filter = ['status', 'date']
    search_fields = ['tour__title']
    readonly_fields = ['seats_booked']

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['tour', 'user', 'rating', 'is_verified', 'created_at']
    list_filter = ['rating', 'is_verified', 'created_at']
    search_fields = ['tour__title', 'user__username', 'text']
    list_editable = ['is_verified']
