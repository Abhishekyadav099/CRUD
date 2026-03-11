package com.company.management.dto;

public class DepartmentResponseDto {

    private Long id;
    private String name;

    public DepartmentResponseDto() {}

    public DepartmentResponseDto(Long id, String name) {
        this.id = id;
        this.name = name;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public static DepartmentResponseDtoBuilder builder() {
        return new DepartmentResponseDtoBuilder();
    }

    public static class DepartmentResponseDtoBuilder {
        private Long id;
        private String name;

        public DepartmentResponseDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public DepartmentResponseDtoBuilder name(String name) {
            this.name = name;
            return this;
        }

        public DepartmentResponseDto build() {
            return new DepartmentResponseDto(id, name);
        }
    }
}
