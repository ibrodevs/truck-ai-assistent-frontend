import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  User, 
  Star, 
  Phone, 
  Mail, 
  Briefcase, 
  MapPin,
  Calendar,
  Award,
  MessageSquare,
  ArrowLeft,
  TrendingUp,
  CheckCircle,
  Clock
} from 'lucide-react'
import { getDriverProfile, getDriverRating, getDriverRatings } from '../services/api'

export default function DriverProfile({ user }) {
  const { driverId } = useParams()
  const navigate = useNavigate()
  const [driver, setDriver] = useState(null)
  const [averageRating, setAverageRating] = useState(null)
  const [ratings, setRatings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDriverData()
  }, [driverId])

  const fetchDriverData = async () => {
    try {
      setLoading(true)
      const [profileRes, ratingRes, ratingsRes] = await Promise.all([
        getDriverProfile(driverId),
        getDriverRating(driverId),
        getDriverRatings(driverId)
      ])
      
      setDriver(profileRes.data)
      setAverageRating(ratingRes.data)
      setRatings(ratingsRes.data)
    } catch (error) {
      console.error('Error fetching driver data:', error)
    } finally {
      setLoading(false)
    }
  }

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= Math.round(rating)
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-600'
            }`}
          />
        ))}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="flex space-x-1 mb-4 justify-center">
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
          </div>
          <p className="text-gray-300">Загрузка профиля...</p>
        </div>
      </div>
    )
  }

  if (!driver) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <User className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Водитель не найден</h2>
          <p className="text-gray-400 mb-6">Профиль водителя не существует или был удален</p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-xl transition-all"
          >
            Вернуться назад
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1">
            <div className="glass-effect rounded-2xl p-6 border border-white/10 sticky top-24">
              {/* Avatar */}
              <div className="flex flex-col items-center mb-6">
                <div className="w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mb-4">
                  <User className="w-16 h-16 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white text-center mb-1">
                  {driver.first_name} {driver.last_name}
                </h2>
                <p className="text-gray-400 text-sm">@{driver.username}</p>
                
                {/* Status Badge */}
                <div className={`mt-4 px-4 py-2 rounded-full text-sm font-medium ${
                  driver.available 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                  {driver.available ? 'Доступен' : 'Занят'}
                </div>
              </div>

              {/* Rating */}
              {averageRating && averageRating.total_ratings > 0 && (
                <div className="mb-6 p-4 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400 text-sm">Общий рейтинг</span>
                    <span className="text-2xl font-bold text-white">
                      {averageRating.average_rating.toFixed(1)}
                    </span>
                  </div>
                  {renderStars(averageRating.average_rating)}
                  <p className="text-xs text-gray-500 mt-2">
                    {averageRating.total_ratings} {averageRating.total_ratings === 1 ? 'оценка' : 'оценок'}
                  </p>

                  {/* Rating Breakdown */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Пунктуальность</span>
                      <span className="text-white font-medium">{averageRating.punctuality.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Профессионализм</span>
                      <span className="text-white font-medium">{averageRating.professionalism.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Коммуникация</span>
                      <span className="text-white font-medium">{averageRating.communication.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Info */}
              <div className="space-y-3">
                {driver.phone && (
                  <div className="flex items-center space-x-3 text-sm">
                    <Phone className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                    <span className="text-gray-300">{driver.phone}</span>
                  </div>
                )}
                {driver.company && (
                  <div className="flex items-center space-x-3 text-sm">
                    <Briefcase className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                    <span className="text-gray-300">{driver.company}</span>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <button className="w-full mt-6 px-4 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-xl transition-all font-medium flex items-center justify-center space-x-2">
                <MessageSquare className="w-5 h-5" />
                <span>Связаться</span>
              </button>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            {driver.bio && (
              <div className="glass-effect rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                  <User className="w-5 h-5 text-cyan-500" />
                  <span>О себе</span>
                </h3>
                <p className="text-gray-300 leading-relaxed">{driver.bio}</p>
              </div>
            )}

            {/* Experience & Skills */}
            <div className="glass-effect rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <Award className="w-5 h-5 text-cyan-500" />
                <span>Опыт и навыки</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {driver.experience_years > 0 && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
                    <Clock className="w-5 h-5 text-cyan-500" />
                    <div>
                      <p className="text-sm text-gray-400">Опыт работы</p>
                      <p className="text-white font-medium">{driver.experience_years} лет</p>
                    </div>
                  </div>
                )}
                
                {driver.license_categories && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
                    <CheckCircle className="w-5 h-5 text-cyan-500" />
                    <div>
                      <p className="text-sm text-gray-400">Категории</p>
                      <p className="text-white font-medium">{driver.license_categories}</p>
                    </div>
                  </div>
                )}
              </div>

              {driver.skills && (
                <div>
                  <p className="text-sm text-gray-400 mb-2">Навыки и умения</p>
                  <p className="text-gray-300">{driver.skills}</p>
                </div>
              )}

              {driver.preferred_routes && (
                <div className="mt-4">
                  <p className="text-sm text-gray-400 mb-2 flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-cyan-500" />
                    <span>Предпочитаемые маршруты</span>
                  </p>
                  <p className="text-gray-300">{driver.preferred_routes}</p>
                </div>
              )}
            </div>

            {/* Reviews */}
            {ratings && ratings.length > 0 && (
              <div className="glass-effect rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                  <Star className="w-5 h-5 text-cyan-500" />
                  <span>Отзывы ({ratings.length})</span>
                </h3>
                
                <div className="space-y-4">
                  {ratings.slice(0, 5).map((rating) => (
                    <div key={rating.id} className="p-4 bg-gray-800/50 rounded-xl border border-gray-700/50">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-white font-medium">{rating.rated_by_username}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(rating.created_at).toLocaleDateString('ru-RU')}
                          </p>
                        </div>
                        {renderStars(rating.rating)}
                      </div>
                      {rating.comment && (
                        <p className="text-gray-300 text-sm mt-2">{rating.comment}</p>
                      )}
                      <div className="flex space-x-4 mt-3 text-xs text-gray-400">
                        <span>Пунктуальность: {rating.punctuality}/5</span>
                        <span>Профессионализм: {rating.professionalism}/5</span>
                        <span>Коммуникация: {rating.communication}/5</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
