from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Country, City, Tour, TourInventory, Review
from .serializers import (
    CountrySerializer, CitySerializer, TourListSerializer, 
    TourDetailSerializer, TourInventorySerializer, ReviewSerializer
)

class CountryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Country.objects.all()
    serializer_class = CountrySerializer
    filter_backends = [filters.SearchFilter, DjangoFilterBackend]
    search_fields = ['name', 'code']
    filterset_fields = ['continent', 'is_featured']

    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured = self.queryset.filter(is_featured=True)
        serializer = self.get_serializer(featured, many=True)
        return Response(serializer.data)

class CityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = City.objects.select_related('country').all()
    serializer_class = CitySerializer
    filter_backends = [filters.SearchFilter, DjangoFilterBackend]
    search_fields = ['name', 'country__name']
    filterset_fields = ['country', 'is_popular']
    lookup_field = 'slug'

    @action(detail=False, methods=['get'])
    def popular(self, request):
        popular = self.queryset.filter(is_popular=True)
        serializer = self.get_serializer(popular, many=True)
        return Response(serializer.data)

class TourViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tour.objects.select_related('city__country').prefetch_related('images', 'reviews').filter(is_published=True)
    filter_backends = [filters.SearchFilter, DjangoFilterBackend, filters.OrderingFilter]
    search_fields = ['title', 'short_desc', 'city__name', 'city__country__name']
    filterset_fields = ['city', 'city__country', 'difficulty', 'is_featured']
    ordering_fields = ['base_price', 'duration_days', 'created_at']
    lookup_field = 'slug'

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return TourDetailSerializer
        return TourListSerializer

    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured = self.queryset.filter(is_featured=True)[:10]
        serializer = self.get_serializer(featured, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def availability(self, request, slug=None):
        tour = self.get_object()
        inventory = TourInventory.objects.filter(tour=tour, status='available')
        serializer = TourInventorySerializer(inventory, many=True)
        return Response(serializer.data)
