package com.oxipure.dto;

import com.oxipure.entity.Product;
import com.oxipure.entity.ProductCategory;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductDto {

    private Long id;
    private String name;
    private String model;
    private String description;
    private String shortDescription;
    private BigDecimal price;
    private BigDecimal originalPrice;
    private BigDecimal discountPercentage;
    private String imageUrl;
    private List<String> additionalImages;
    
    // Technical Specifications
    private String technology;
    private String filtrationStages;
    private String capacity;
    private String tankCapacity;
    private String tdsCapacity;
    private String powerConsumption;
    private String warranty;
    private String dimensions;
    private String weight;
    
    private List<String> features;
    private ProductCategory category;
    private boolean featured;
    private boolean bestSeller;
    private Integer stockQuantity;
    private Double rating;
    private Integer reviewCount;

    public static ProductDto fromEntity(Product product) {
        return ProductDto.builder()
                .id(product.getId())
                .name(product.getName())
                .model(product.getModel())
                .description(product.getDescription())
                .shortDescription(product.getShortDescription())
                .price(product.getPrice())
                .originalPrice(product.getOriginalPrice())
                .discountPercentage(product.getDiscountPercentage())
                .imageUrl(product.getImageUrl())
                .additionalImages(product.getAdditionalImages())
                .technology(product.getTechnology())
                .filtrationStages(product.getFiltrationStages())
                .capacity(product.getCapacity())
                .tankCapacity(product.getTankCapacity())
                .tdsCapacity(product.getTdsCapacity())
                .powerConsumption(product.getPowerConsumption())
                .warranty(product.getWarranty())
                .dimensions(product.getDimensions())
                .weight(product.getWeight())
                .features(product.getFeatures())
                .category(product.getCategory())
                .featured(product.isFeatured())
                .bestSeller(product.isBestSeller())
                .stockQuantity(product.getStockQuantity())
                .rating(product.getRating())
                .reviewCount(product.getReviewCount())
                .build();
    }
}
