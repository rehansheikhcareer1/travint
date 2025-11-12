from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CountryViewSet, CityViewSet, TourViewSet

router = DefaultRouter()
router.register('countries', CountryViewSet)
router.register('cities', CityViewSet)
router.register('', TourViewSet, basename='tour')

urlpatterns = [
    path('', include(router.urls)),
]
