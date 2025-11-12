from django.contrib import admin
from .models import Booking, Payment

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ['booking_id', 'guest_name', 'tour', 'num_guests', 'total_price', 'status', 'created_at']
    list_filter = ['status', 'created_at', 'tour__city__country']
    search_fields = ['booking_id', 'guest_name', 'guest_email', 'tour__title']
    readonly_fields = ['booking_id', 'created_at', 'updated_at']
    list_editable = ['status']

@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ['transaction_id', 'booking', 'provider', 'amount', 'status', 'created_at']
    list_filter = ['provider', 'status', 'created_at']
    search_fields = ['transaction_id', 'booking__booking_id']
    readonly_fields = ['created_at', 'updated_at']
