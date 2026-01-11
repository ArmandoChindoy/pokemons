module Paginatable
  extend ActiveSupport::Concern
  
  DEFAULT_PAGE = 1
  DEFAULT_LIMIT = 20
  MAX_LIMIT = 100
  
  private
  
  def pagination_params
    permitted = params.permit(:page, :limit)
    page = permitted[:page].to_i
    limit = permitted[:limit].to_i
    
    {
      page: page.positive? ? page : DEFAULT_PAGE,
      limit: limit.positive? ? [limit, MAX_LIMIT].min : DEFAULT_LIMIT,
      offset: calculate_offset(page, limit)
    }
  end
  
  def calculate_offset(page, limit)
    page_num = page.positive? ? page : DEFAULT_PAGE
    limit_num = limit.positive? ? [limit, MAX_LIMIT].min : DEFAULT_LIMIT
    (page_num - 1) * limit_num
  end
end

