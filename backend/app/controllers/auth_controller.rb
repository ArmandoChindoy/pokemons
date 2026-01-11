class AuthController < ApplicationController
  skip_before_action :authenticate_request
  
  def login
    username = params[:username] || request.headers['X-Username']
    password = params[:password] || request.headers['X-Password']
    
    # Also support HTTP Basic Auth for login
    if username.nil? && password.nil?
      authenticate_or_request_with_http_basic do |u, p|
        username = u
        password = p
      end
    end
    
    if username == 'admin' && password == 'admin'
      render json: { 
        success: true, 
        message: 'Login successful',
        token: 'authenticated' # Simple token for demo
      }, status: :ok
    else
      render json: { 
        success: false, 
        message: 'Invalid credentials' 
      }, status: :unauthorized
    end
  end
end

