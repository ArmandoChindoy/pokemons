class ApplicationController < ActionController::API
  include ActionController::HttpAuthentication::Basic::ControllerMethods
  
  before_action :authenticate_request
  
  private
  
  def authenticate_request
    # Check for token in Authorization header (Bearer token)
    auth_header = request.headers['Authorization']
    if auth_header && auth_header.start_with?('Bearer ')
      token = auth_header.split(' ').last
      return if token == 'authenticated'
    end
    
    # Fall back to HTTP Basic Auth
    authenticate_or_request_with_http_basic do |username, password|
      username == 'admin' && password == 'admin'
    end
  end
end

